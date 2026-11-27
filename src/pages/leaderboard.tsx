import React, { useEffect } from "react";
import { LeaderboardCard, UserProps } from "../components/LeaderboardCard";
import { Sidebar } from "../components/Sidebar";
import { ThemeProvider } from "../contexts/ThemeContext";
import styles from "../styles/pages/Leaderboard.module.css";
import { useSession } from "next-auth/react";
import { GitHub } from "../components/GitHub";
import { useRouter } from "next/router";
import { GetServerSideProps } from "next";
import { Footer } from "../components/Footer";
import SEO from "../components/SEO";
import { getRanking } from './api/user';

interface LeaderboardProps {
  user: UserProps[]

}

export default function Leaderboard(props: LeaderboardProps) {

  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status]);

  return (
    <>
      {session && (
        <>
          <SEO title="Ranking 🏆" />
          <ThemeProvider>
            <Sidebar />
          </ThemeProvider>
          <GitHub />
          <div className={styles.container}>
            <h1>Ranking 🏆</h1>
            <div>
              <p>Posição</p>
              <p>Usuário</p>
              <p>Desafios</p>
              <p>Experiência</p>
            </div>
            <div>
              {props?.user?.map((user, i) => (
                <LeaderboardCard key={i} position={i} user={user} />
              ))}
            </div>
            <br />
            <Footer />
          </div>

        </>
      )
      }
    </>
  );
}

export const getServerSideProps: GetServerSideProps = async () => {
  // Busca direto no banco (antes chamava a URL de produção pela internet).
  try {
    const users = await getRanking();
    return { props: { user: JSON.parse(JSON.stringify(users)) } };
  } catch (e) {
    console.error("Erro ao carregar ranking", e);
    return { props: { user: [] } };
  }
};
