import * as admin from 'firebase-admin';
import { faker } from '@faker-js/faker';

// Point to emulators (no real credentials needed)
process.env.FIRESTORE_EMULATOR_HOST = 'firebase-emulator:8080';
// process.env.FIRESTORE_EMULATOR_HOST = 'localhost:8080';
process.env.FIREBASE_AUTH_EMULATOR_HOST = 'firebase-emulator:9099';
// process.env.FIREBASE_AUTH_EMULATOR_HOST = 'localhost:9099';
process.env.PROJECT_ID = 'note-board-3aa9d';


if (admin.apps.length === 0) {
    admin.initializeApp({
        projectId: process.env.PROJECT_ID,
    });
}

const db = admin.firestore();
const auth = admin.auth();

db.settings({ host: 'localhost:8080', ssl: false });

const COLORS = ['yellow', 'blue', 'green', 'purple', 'orange', 'pink'] as const;
type Color = typeof COLORS[number];

interface Note {
    id: string;
    title: string;
    content: string;
    color: Color;
    creatorId: string;
    position: number;
    createdAt: string;
    updatedAt: string;
}

async function createUser(email: string, password: string, displayName: string): Promise<string | null> {
    try {
        const userRecord = await auth.createUser({
            email,
            password,
            displayName,
        });
        console.log(`✅ Created user: ${email} (${userRecord.uid})`);
        db.collection('users').doc(userRecord.uid).set({
            email,
            fullname: displayName,
            createdAt: new Date().toISOString()
        })
        return userRecord.uid;
    } catch (error: any) {
        console.error(`❌ Failed to create user ${email}:`, error.message);
        return null;
    }
}

async function createNote(uid: string, index: number): Promise<Note> {
    const note: Omit<Note, 'id'> = {
        title: faker.lorem.sentence({ min: 3, max: 8 }).slice(0, 50),
        content: faker.lorem.paragraphs({ min: 1, max: 3 }),
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        creatorId: uid,
        position: index * 100,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    };
    const docRef = db.collection('notes').doc();
    const fullNote: Note = { ...note, id: docRef.id };
    await docRef.set(fullNote);
    console.log(`   📝 Created note: "${fullNote.title.substring(0, 30)}..." for user ${uid}`);
    return fullNote;
}

async function seed() {
    console.log('🌱 Seeding Firebase Emulators...\n');

    // Create two users
    const user1 = await createUser('user1@example.com', 'password123', 'User1');
    const user2 = await createUser('user2@example.com', 'password123', 'User2');

    if (!user1 || !user2) {
        console.error('Aborting: could not create users.');
        process.exit(1);
    }

    // Create 4 notes for Alice, 4 for Bob
    const users = [user1, user2];
    for (const uid of users) {
        for (let i = 0; i < 4; i++) {
            await createNote(uid, i);
        }
    }

    console.log('\n✅ Seeding complete!');
    console.log('You can now log into the frontend with:');
    console.log('  user1@example.com / password123');
    console.log('  user2@example.com / password123');
    process.exit(0);
}

seed().catch((err) => {
    console.error('Fatal error during seed:', err);
    process.exit(1);
});