import { Logger, Module } from '@nestjs/common';
// import { FirestoreProvider } from './firestore.provider';
import { ConfigModule, ConfigService } from '@nestjs/config';
import * as admin from 'firebase-admin';
// import { FirestoreProvider } from './firestore.provider';
// import * as firebase from "firebase/app";
// const logger = new Logger()

const firebaseProvider = {
  provide: 'FIREBASE_APP',
  useFactory: (configService: ConfigService) => {
    const firebaseConfig = {
      // type: configService.get<string>('TYPE'),
      projectId: configService.get<string>('PROJECT_ID'),
      // private_key: configService.get<string>('PRIVATE_KEY'),
      // client_email: configService.get<string>('CLIENT_EMAIL'),
      // private_key_id: configService.get<string>('PRIVATE_KEY_ID'),
      // client_id: configService.get<string>('CLIENT_ID'),
      // auth_uri: configService.get<string>('AUTH_URI'),
      // token_uri: configService.get<string>('TOKEN_URI'),
      // auth_provider_x509_cert_url: configService.get<string>('AUTH_CERT_URL'),
      // client_x509_cert_url: configService.get<string>('CLIENT_CERT_URL'),
      // universe_domain: configService.get<string>('UNIVERSAL_DOMAIN'),
    } as admin.ServiceAccount;

    const adminApp = admin.initializeApp({
      ...firebaseConfig
      // credential: admin.credential.cert(firebaseConfig),
      // databaseURL: `https://${firebaseConfig.projectId}.firebaseio.com`,
      // storageBucket: `${firebaseConfig.projectId}.appspot.com`,
    });
    return adminApp;
  },
  inject: [ConfigService],
}

const firestoreProvider = {
  provide: 'FIRESTORE',
  useFactory: (app: admin.app.App) => {
    const db = app.firestore();
    if (process.env.NODE_ENV !== 'production') {
      db.settings({
        host: 'localhost:8080', // Firestore emulator
        ssl: false,
      });
    }
    return db;
  },
  inject: ['FIREBASE_APP'],
}



@Module({
  controllers: [],
  providers: [
    firebaseProvider,
    firestoreProvider,
    // FirestoreProvider
  ],
  imports: [ConfigModule],
  exports: [
    'FIREBASE_APP',
    'FIRESTORE',
     /* FirestoreProvider, */],
})
export class FirebaseModule { }
