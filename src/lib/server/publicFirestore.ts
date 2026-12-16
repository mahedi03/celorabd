import { getApps, initializeApp } from "firebase/app";
import { getFirestore, setLogLevel, type Firestore } from "firebase/firestore/lite";

try {
  setLogLevel("silent");
} catch {}

const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;

const publicApp =
  apiKey && projectId
    ? getApps().find((candidate) => candidate.name === "public-content") ||
      initializeApp(
        {
          apiKey,
          authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
          projectId,
          appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
        },
        "public-content"
      )
    : null;

export const publicFirestore: Firestore | null = publicApp
  ? getFirestore(publicApp)
  : null;
