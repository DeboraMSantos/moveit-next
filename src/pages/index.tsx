import React, { useEffect } from 'react';
import { ChallengesProvider } from '../contexts/ChallengesContext';
import { CountdownProvider } from '../contexts/CountdownContext';
import { ThemeProvider } from '../contexts/ThemeContext';
import { ProfileProvider } from "../contexts/ProfileContext";

import { CompletedChallenges } from '../components/CompletedChallenges';
import { Countdown } from '../components/Countdown';
import { ExperienceBar } from '../components/ExperienceBar';
import { Profile } from '../components/Profile';
import { ChallengeBox } from '../components/ChallengeBox';
import { Sidebar } from '../components/Sidebar';
import { GitHub } from '../components/GitHub';
import { Footer } from '../components/Footer';

import styles from '../styles/pages/Home.module.css';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/router';
import SEO from '../components/SEO';


interface HomeProps {
  level: number;
  currentExperience: number;
  challengesCompleted: number;
}

export default function Home(props: HomeProps) {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status]);

  return (
    <>
      {
        session && (
          <>

            <SEO title="Início" />
            <ProfileProvider
              avatarUrl={session.user.image}
              name={session.user.name}
              email={session.user.email}
            >
              <ChallengesProvider
                level={props.level}
                currentExperience={props.currentExperience}
                challengesCompleted={props.challengesCompleted}

              >
                <div className={styles.container}>
                  <ThemeProvider>
                    <Sidebar />
                  </ThemeProvider>
                  <GitHub />
                  <ExperienceBar />
                  <CountdownProvider>
                    <section>
                      <div>
                        <Profile />
                        <CompletedChallenges />
                        <Countdown />
                      </div>
                      <div>
                        <ChallengeBox />
                      </div>
                    </section>

                    <Footer />
                  </CountdownProvider>
                </div>
              </ChallengesProvider>
            </ProfileProvider>
          </>
        )
      }
    </>
  );
}
