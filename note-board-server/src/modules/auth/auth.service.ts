import { BadRequestException, Inject, Injectable, InternalServerErrorException } from '@nestjs/common';
import { SignupDTO } from './dto/';
import { User } from '@src/types';
import { UserRecord } from 'firebase-admin/auth';
import { app } from 'firebase-admin';

@Injectable()
export class AuthService {

  private firestoreDb: FirebaseFirestore.Firestore;
  constructor(
    @Inject('FIREBASE_APP') private readonly firebaseApp: app.App,
  ) {
    this.firestoreDb = this.firebaseApp.firestore()
  }

  async signIn(token: string): Promise<{ token: string, user: User }> {
    try {
      const decodedToken = await this.firebaseApp.auth().verifyIdToken(token);
      const user = await this.firebaseApp.auth().getUser(decodedToken.uid);
      !user && (() => { throw new BadRequestException('Invalid token') })();
      return {
        token,
        user: {
          id: user.uid,
          email: user.email!,
          fullname: user.displayName!
        }
      }
    } catch (error) {
      throw error;
    }
  }

  async signUp(signupDto: SignupDTO): Promise<UserRecord> {
    try {
      let query: FirebaseFirestore.Query = this.firestoreDb.collection('users');
      const querySnp = await query.where('email', '==', signupDto.email).get()
      if (!querySnp.empty)
        throw new BadRequestException(`Email already exists`);

      const user: UserRecord = await this.firebaseApp.auth().createUser({
        email: signupDto.email,
        password: signupDto.password,
        displayName: signupDto.fullname,
      })
      !user && (() => { throw new InternalServerErrorException('User creation failed') })();
      const result = await this.firestoreDb.collection('users').doc(user.uid).set({
        email: user.email!,
        fullname: user.displayName!,
        createdAt: new Date().toISOString(),
      })
      !result && (() => { throw new InternalServerErrorException('User creation failed') })()
      return user;
    } catch (error) {
      throw error;
    }
  }

}
