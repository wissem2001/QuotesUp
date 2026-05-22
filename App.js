import { useState, useEffect, useRef } from "react";
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView,
  Animated, Dimensions, StatusBar, Share, Vibration,
  Switch, Modal,
} from "react-native";

const { width } = Dimensions.get("window");

const CITATIONS = {
  motivation: [
    { id: 1, texte: "Chaque jour est une nouvelle chance de changer ta vie.", auteur: "Anonyme" },
    { id: 2, texte: "Le succes, tomber 7 fois et se relever 8.", auteur: "Proverbe japonais" },
    { id: 3, texte: "La seule facon de faire du bon travail est d aimer ce que tu fais.", auteur: "Steve Jobs" },
    { id: 4, texte: "Commence la ou tu es. Utilise ce que tu as. Fais ce que tu peux.", auteur: "Arthur Ashe" },
    { id: 5, texte: "Les reves ne se realisent pas pendant que tu dors.", auteur: "Anonyme" },
    { id: 6, texte: "Un voyage de mille lieues commence par un seul pas.", auteur: "Lao Tseu" },
    { id: 7, texte: "Crois en toi et tout deviendra possible.", auteur: "Anonyme" },
    { id: 8, texte: "La discipline est le pont entre les objectifs et les accomplissements.", auteur: "Jim Rohn" },
    { id: 9, texte: "Ne compte pas les jours, fais que les jours comptent.", auteur: "Muhammad Ali" },
    { id: 10, texte: "La vie ne s ameliore pas par chance, elle s ameliore par le changement.", auteur: "Jim Rohn" },
    { id: 11, texte: "Sois le changement que tu veux voir dans le monde.", auteur: "Gandhi" },
    { id: 12, texte: "Le courage est d agir malgre la peur.", auteur: "Mark Twain" },
    { id: 13, texte: "Transforme chaque obstacle en opportunite.", auteur: "Anonyme" },
    { id: 14, texte: "Arrete de rever et commence a faire.", auteur: "Anonyme" },
    { id: 15, texte: "Tu es plus courageux que tu ne le crois.", auteur: "A.A. Milne" },
    { id: 16, texte: "Chaque expert a ete un debutant un jour.", auteur: "Anonyme" },
    { id: 17, texte: "La perseverance est la mere du succes.", auteur: "Anonyme" },
    { id: 18, texte: "Vis ta passion, pas ton excuse.", auteur: "Anonyme" },
    { id: 19, texte: "Fais de ta vie un reve et du reve une realite.", auteur: "Saint-Exupery" },
    { id: 20, texte: "Le succes appartient a ceux qui croient en leurs reves.", auteur: "Roosevelt" },
  ],
  islam: [
    { id: 21, texte: "Certes, avec la difficulte il y a une facilite.", auteur: "Coran 94:5" },
    { id: 22, texte: "Allah n impose a aucune ame une charge superieure a sa capacite.", auteur: "Coran 2:286" },
    { id: 23, texte: "Qui se confie en Allah, Il lui suffit.", auteur: "Coran 65:3" },
    { id: 24, texte: "La patience est une lumiere.", auteur: "Hadith" },
    { id: 25, texte: "Le meilleur d entre vous est celui qui a le meilleur caractere.", auteur: "Hadith" },
    { id: 26, texte: "Ne desespere jamais de la misericorde d Allah.", auteur: "Coran 39:53" },
    { id: 27, texte: "Rappelle-toi d Allah et Il se rappellera de toi.", auteur: "Coran 2:152" },
    { id: 28, texte: "Souris a ton frere, c est une aumone.", auteur: "Hadith" },
    { id: 29, texte: "La richesse vient de la richesse de l ame.", auteur: "Hadith" },
    { id: 30, texte: "Cherche la science du berceau jusqu a la tombe.", auteur: "Hadith" },
    { id: 31, texte: "Facilite et ne complique pas.", auteur: "Hadith" },
    { id: 32, texte: "La gratitude multiplie les bienfaits.", auteur: "Coran 14:7" },
    { id: 33, texte: "Le coeur au repos trouve la paix dans le rappel d Allah.", auteur: "Coran 13:28" },
    { id: 34, texte: "Sois dans ce monde comme un etranger de passage.", auteur: "Hadith" },
    { id: 35, texte: "La misericorde ne sera accordee qu aux misericordieux.", auteur: "Hadith" },
    { id: 36, texte: "La bonté envers les parents est la porte du Paradis.", auteur: "Hadith" },
    { id: 37, texte: "Invoque Allah dans le bonheur, Il te repondra dans l adversite.", auteur: "Hadith" },
    { id: 38, texte: "Fais le bien meme si tu penses que personne ne te voit.", auteur: "Anonyme" },
    { id: 39, texte: "Chaque nuit qui tombe est une chance de se repentir.", auteur: "Anonyme" },
    { id: 40, texte: "La sincerite est la cle de toute action benie.", auteur: "Anonyme" },
  ],
  amour: [
    { id: 41, texte: "Aimer, c est trouver sa richesse hors de soi.", auteur: "Bossuet" },
    { id: 42, texte: "L amour ne se voit pas avec les yeux, mais avec le coeur.", auteur: "Shakespeare" },
    { id: 43, texte: "Le bonheur est double quand on le partage.", auteur: "Anonyme" },
    { id: 44, texte: "Ou il y a amour il y a vie.", auteur: "Gandhi" },
    { id: 45, texte: "Aimer, c est agir.", auteur: "Victor Hugo" },
    { id: 46, texte: "Le vrai amour est celui qui resiste au temps.", auteur: "Anonyme" },
    { id: 47, texte: "Aimer c est se regarder ensemble dans la meme direction.", auteur: "Saint-Exupery" },
    { id: 48, texte: "L amour est la seule chose qui grandit quand on la donne.", auteur: "Saint-Exupery" },
    { id: 49, texte: "La chose la plus precieuse que tu puisses donner c est ton temps.", auteur: "Anonyme" },
    { id: 50, texte: "Le plus grand bonheur c est d etre aime pour ce qu on est.", auteur: "Anonyme" },
    { id: 51, texte: "L amour vrai ne connait pas la distance.", auteur: "Anonyme" },
    { id: 52, texte: "Ensemble on est invincibles.", auteur: "Anonyme" },
    { id: 53, texte: "Protege ceux que tu aimes.", auteur: "Anonyme" },
    { id: 54, texte: "Un ami sincere vaut mieux que mille faux.", auteur: "Anonyme" },
    { id: 55, texte: "Cheris les moments simples, ce sont eux qui restent.", auteur: "Anonyme" },
    { id: 56, texte: "L amour est patient, l amour est doux.", auteur: "Bible" },
    { id: 57, texte: "Aimer c est rendre l autre meilleur.", auteur: "Anonyme" },
    { id: 58, texte: "La famille est notre premier amour.", auteur: "Anonyme" },
    { id: 59, texte: "On recoit l amour qu on pense meriter.", auteur: "Chbosky" },
    { id: 60, texte: "Les meilleures choses de la vie ne s achetent pas.", auteur: "Anonyme" },
  ],
  sport: [
    { id: 61, texte: "La douleur est temporaire. La fierte est eternelle.", auteur: "Lance Armstrong" },
    { id: 62, texte: "Les champions ne sont pas nes, ils sont faits.", auteur: "Muhammad Ali" },
    { id: 63, texte: "Entraine-toi dur, gagne facile.", auteur: "Anonyme" },
    { id: 64, texte: "Aucun gain sans douleur.", auteur: "Proverbe" },
    { id: 65, texte: "Ce qui ne te tue pas te rend plus fort.", auteur: "Nietzsche" },
    { id: 66, texte: "Sois plus fort que tes excuses.", auteur: "Anonyme" },
    { id: 67, texte: "Le corps atteint ce que l esprit croit.", auteur: "Anonyme" },
    { id: 68, texte: "Ton seul concurrent c est toi d hier.", auteur: "Anonyme" },
    { id: 69, texte: "La sueur d aujourd hui est la victoire de demain.", auteur: "Anonyme" },
    { id: 70, texte: "Si ca ne te defie pas, ca ne te change pas.", auteur: "Fred DeVito" },
    { id: 71, texte: "Quand tu veux abandonner, rappelle-toi pourquoi tu as commence.", auteur: "Anonyme" },
    { id: 72, texte: "Gagne dans ta tete d abord.", auteur: "Anonyme" },
    { id: 73, texte: "La regularite bat l intensite.", auteur: "Anonyme" },
    { id: 74, texte: "Repousse tes limites chaque jour.", auteur: "Anonyme" },
    { id: 75, texte: "Les champions continuent quand ils n en peuvent plus.", auteur: "Anonyme" },
    { id: 76, texte: "Transforme la douleur en carburant.", auteur: "Anonyme" },
    { id: 77, texte: "Chaque goutte de sueur est un investissement.", auteur: "Anonyme" },
    { id: 78, texte: "Le mental fait la difference entre les bons et les grands.", auteur: "Anonyme" },
    { id: 79, texte: "Un jour a la fois, une rep a la fois.", auteur: "Anonyme" },
    { id: 80, texte: "La victoire aime la preparation.", auteur: "Anonyme" },
  ],
};

const THEMES = [
  { id: "motivation", label: "Motivation", emoji: "🔥", color: "#f97316" },
  { id: "islam", label: "Islam", emoji: "☪️", color: "#10b981" },
  { id: "amour", label: "Amour", emoji: "❤️", color: "#ec4899" },
  { id: "sport", label: "Sport", emoji: "💪", color: "#3b82f6" },
];

const XP_LIKE = 10, XP_SHARE = 25, XP_DAILY = 50, XP_PAR_NIVEAU = 100;
const getNiveau = (xp) => Math.floor(xp / XP_PAR_NIVEAU) + 1;
const getXpDansNiveau = (xp) => xp % XP_PAR_NIVEAU;

const LEADERBOARD_BASE = [
  { nom: "Youssef K.", xp: 1240, emoji: "🔥" },
  { nom: "Fatima B.", xp: 980, emoji: "⭐" },
  { nom: "Adam R.", xp: 870, emoji: "💎" },
  { nom: "Sara M.", xp: 740, emoji: "🏅" },
  { nom: "Karim D.", xp: 620, emoji: "🎯" },
  { nom: "Nour A.", xp: 510, emoji: "✨" },
  { nom: "Rayan S.", xp: 430, emoji: "🌟" },
];

function BottomNav({ screen, setScreen, theme, C }) {
  const items = [
    { id: "home", emoji: "🏠", label: "Accueil" },
    { id: "favoris", emoji: "❤️", label: "Favoris" },
    { id: "leaderboard", emoji: "🏆", label: "Top" },
    { id: "profil", emoji: "👤", label: "Profil" },
  ];
  return (
    <View style={[st.bottomNav, { backgroundColor: C.surface, borderTopColor: C.border }]}>
      {items.map((item) => (
        <TouchableOpacity key={item.id} style={st.navItem} onPress={() => setScreen(item.id)}>
          <Text style={{ fontSize: 20 }}>{item.emoji}</Text>
          <Text style={[st.navLabel, { color: screen === item.id ? theme.color : C.muted }]}>{item.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

export default function App() {
  const [screen, setScreen] = useState("home");
  const [themeActif, setThemeActif] = useState("motivation");
  const [indexCitation, setIndexCitation] = useState(0);
  const [favoris, setFavoris] = useState([]);
  const [xp, setXp] = useState(0);
  const [streak] = useState(3);
  const [citationsVues, setCitationsVues] = useState([]);
  const [darkMode, setDarkMode] = useState(true);
  const [xpMsg, setXpMsg] = useState(null);
  const [showLevelUp, setShowLevelUp] = useState(false);
  const [notifOn, setNotifOn] = useState(true);
  const [prevNiveau, setPrevNiveau] = useState(1);

  const fadeAnim = useRef(new Animated.Value(1)).current;
  const scaleHeart = useRef(new Animated.Value(1)).current;
  const xpBarAnim = useRef(new Animated.Value(0)).current;
  const lvlScale = useRef(new Animated.Value(0)).current;
  const lvlOpacity = useRef(new Animated.Value(0)).current;

  const C = {
    bg: darkMode ? "#07080f" : "#f0f0f5",
    surface: darkMode ? "#111827" : "#ffffff",
    surface2: darkMode ? "#1f2937" : "#e5e7eb",
    text: darkMode ? "#f9fafb" : "#111827",
    muted: darkMode ? "#6b7280" : "#9ca3af",
    border: darkMode ? "#1f2937" : "#e5e7eb",
  };

  const theme = THEMES.find((t) => t.id === themeActif);
  const citations = CITATIONS[themeActif];
  const citation = citations[indexCitation % citations.length];
  const niveau = getNiveau(xp);
  const xpProgress = getXpDansNiveau(xp);
  const estFavori = favoris.includes(citation.id);

  useEffect(() => {
    Animated.timing(xpBarAnim, {
      toValue: xpProgress / XP_PAR_NIVEAU,
      duration: 600, useNativeDriver: false,
    }).start();
  }, [xp]);

  useEffect(() => {
    addXp(XP_DAILY, "+50 XP Connexion !");
  }, []);

  useEffect(() => {
    if (niveau > prevNiveau) {
      setPrevNiveau(niveau);
      lvlScale.setValue(0);
      lvlOpacity.setValue(0);
      setShowLevelUp(true);
      Vibration.vibrate([0, 100, 50, 200]);
      Animated.parallel([
        Animated.spring(lvlScale, { toValue: 1, friction: 5, useNativeDriver: true }),
        Animated.timing(lvlOpacity, { toValue: 1, duration: 300, useNativeDriver: true }),
      ]).start();
      setTimeout(() => {
        Animated.timing(lvlOpacity, { toValue: 0, duration: 300, useNativeDriver: true }).start(() => setShowLevelUp(false));
      }, 3000);
    }
  }, [niveau]);

  function addXp(montant, msg) {
    setXp((prev) => prev + montant);
    setXpMsg(msg);
    setTimeout(() => setXpMsg(null), 2000);
  }

  function nextCitation(dir) {
    Animated.timing(fadeAnim, { toValue: 0, duration: 150, useNativeDriver: true }).start(() => {
      const total = citations.length;
      const newIdx = (indexCitation + dir + total) % total;
      setIndexCitation(newIdx);
      const newCit = citations[newIdx];
      if (!citationsVues.includes(newCit.id)) setCitationsVues((v) => [...v, newCit.id]);
      Animated.timing(fadeAnim, { toValue: 1, duration: 250, useNativeDriver: true }).start();
    });
  }

  function toggleFavori() {
    Vibration.vibrate(40);
    Animated.sequence([
      Animated.timing(scaleHeart, { toValue: 1.4, duration: 100, useNativeDriver: true }),
      Animated.timing(scaleHeart, { toValue: 1, duration: 100, useNativeDriver: true }),
    ]).start();
    if (!estFavori) {
      setFavoris((f) => [...f, citation.id]);
      addXp(XP_LIKE, "+10 XP Favori !");
    } else {
      setFavoris((f) => f.filter((id) => id !== citation.id));
    }
  }

  async function partager() {
    await Share.share({ message: citation.texte + "\n— " + citation.auteur + "\n\nVia QuotesUp" });
    addXp(XP_SHARE, "+25 XP Partage !");
  }

  // Leaderboard avec moi dedans
  const meEntry = { nom: "Moi 👋", xp, emoji: "🆕", isMe: true };
  const lb = [...LEADERBOARD_BASE, meEntry].sort((a, b) => b.xp - a.xp);

  // MODAL LEVEL UP
  const LevelUpModal = () => (
    <Modal transparent visible={showLevelUp} animationType="none">
      <View style={st.lvlOverlay}>
        <Animated.View style={[st.lvlBox, { transform: [{ scale: lvlScale }], opacity: lvlOpacity, borderColor: theme.color }]}>
          <Text style={{ fontSize: 60 }}>🎉</Text>
          <Text style={st.lvlTitle}>NIVEAU {niveau} !</Text>
          <Text style={[st.lvlSub, { color: theme.color }]}>Felicitations !</Text>
          <Text style={st.lvlDesc}>Continue comme ca !</Text>
        </Animated.View>
      </View>
    </Modal>
  );

  // ═══ HOME ═══
  if (screen === "home") return (
    <View style={[st.screen, { backgroundColor: C.bg }]}>
      <StatusBar barStyle={darkMode ? "light-content" : "dark-content"} />
      <LevelUpModal />

      {xpMsg && (
        <View style={[st.xpNotif, { backgroundColor: theme.color }]}>
          <Text style={st.xpNotifTxt}>{xpMsg}</Text>
        </View>
      )}

      <View style={st.header}>
        <View>
          <Text style={[st.appTitle, { color: C.text }]}>QuotesUp</Text>
          <Text style={[st.appSub, { color: C.muted }]}>🔥 Streak : {streak} jours</Text>
        </View>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
          <Text style={{ fontSize: 14 }}>{darkMode ? "🌙" : "☀️"}</Text>
          <Switch value={darkMode} onValueChange={setDarkMode} trackColor={{ true: theme.color }} thumbColor="#fff" style={{ transform: [{ scaleX: 0.75 }, { scaleY: 0.75 }] }} />
          <TouchableOpacity onPress={() => setScreen("profil")} style={[st.lvlBadge, { backgroundColor: theme.color + "22", borderColor: theme.color }]}>
            <Text style={[{ fontWeight: "800", fontSize: 12 }, { color: theme.color }]}>Niv.{niveau}</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* XP Bar */}
      <View style={{ paddingHorizontal: 20, marginBottom: 10, flexDirection: "row", alignItems: "center", gap: 10 }}>
        <View style={[st.xpBg, { backgroundColor: C.surface2 }]}>
          <Animated.View style={[st.xpFill, { backgroundColor: theme.color, width: xpBarAnim.interpolate({ inputRange: [0, 1], outputRange: ["0%", "100%"] }) }]} />
        </View>
        <Text style={{ color: C.muted, fontSize: 11 }}>{xpProgress}/100</Text>
      </View>

      {/* Themes */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ maxHeight: 50, marginBottom: 14 }} contentContainerStyle={{ paddingHorizontal: 20, gap: 8 }}>
        {THEMES.map((t) => (
          <TouchableOpacity key={t.id} onPress={() => { setThemeActif(t.id); setIndexCitation(0); }}
            style={[st.themeBtn, { backgroundColor: C.surface, borderColor: C.border }, themeActif === t.id && { backgroundColor: t.color, borderColor: t.color }]}>
            <Text>{t.emoji}</Text>
            <Text style={[{ fontSize: 12, fontWeight: "600" }, { color: themeActif === t.id ? "#fff" : C.muted }]}>{t.label}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Citation card */}
      <Animated.View style={[st.card, { opacity: fadeAnim, backgroundColor: C.surface, borderColor: theme.color + "55" }]}>
        <View style={[st.cardTop, { backgroundColor: theme.color }]} />
        <Text style={{ fontSize: 36, marginBottom: 14 }}>{theme.emoji}</Text>
        <Text style={[st.cardText, { color: C.text }]}>"{citation.texte}"</Text>
        <Text style={[st.cardAuthor, { color: theme.color }]}>— {citation.auteur}</Text>
        <View style={st.actions}>
          <TouchableOpacity onPress={() => nextCitation(-1)} style={[st.btn, { backgroundColor: C.surface2 }]}>
            <Text style={[{ fontSize: 18, fontWeight: "700" }, { color: C.muted }]}>←</Text>
          </TouchableOpacity>
          <Animated.View style={{ transform: [{ scale: scaleHeart }] }}>
            <TouchableOpacity onPress={toggleFavori} style={[st.btnHeart, { backgroundColor: estFavori ? "#ec4899" + "33" : C.surface2 }]}>
              <Text style={{ fontSize: 24 }}>{estFavori ? "❤️" : "🤍"}</Text>
            </TouchableOpacity>
          </Animated.View>
          <TouchableOpacity onPress={partager} style={[st.btn, { backgroundColor: C.surface2 }]}>
            <Text style={{ fontSize: 18 }}>📤</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => nextCitation(1)} style={[st.btn, { backgroundColor: C.surface2 }]}>
            <Text style={[{ fontSize: 18, fontWeight: "700" }, { color: C.muted }]}>→</Text>
          </TouchableOpacity>
        </View>
      </Animated.View>

      {/* Stats */}
      <View style={[st.statsRow, { backgroundColor: C.surface, borderColor: C.border }]}>
        {[
          { v: citationsVues.length, l: "Lues", c: theme.color },
          { v: favoris.length, l: "Favoris", c: "#ec4899" },
          { v: xp, l: "XP", c: "#f97316" },
          { v: streak + "🔥", l: "Streak", c: "#eab308" },
        ].map((s) => (
          <View key={s.l} style={st.statBox}>
            <Text style={[st.statVal, { color: s.c }]}>{s.v}</Text>
            <Text style={[st.statLbl, { color: C.muted }]}>{s.l}</Text>
          </View>
        ))}
      </View>

      <BottomNav screen={screen} setScreen={setScreen} theme={theme} C={C} />
    </View>
  );

  // ═══ FAVORIS ═══
  if (screen === "favoris") {
    const fav = Object.values(CITATIONS).flat().filter((c) => favoris.includes(c.id));
    return (
      <View style={[st.screen, { backgroundColor: C.bg }]}>
        <StatusBar barStyle={darkMode ? "light-content" : "dark-content"} />
        <View style={st.header}>
          <Text style={[st.appTitle, { color: C.text }]}>❤️ Favoris</Text>
        </View>
        <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 90, gap: 12 }}>
          {fav.length === 0
            ? <View style={{ alignItems: "center", marginTop: 60 }}>
                <Text style={{ fontSize: 48 }}>🤍</Text>
                <Text style={{ color: C.muted, marginTop: 12, textAlign: "center" }}>Aucun favori pour l instant.</Text>
              </View>
            : fav.map((c) => (
                <View key={c.id} style={[st.favCard, { backgroundColor: C.surface, borderColor: "#ec4899" + "44" }]}>
                  <Text style={[{ fontSize: 15, fontWeight: "600", lineHeight: 22, marginBottom: 6 }, { color: C.text }]}>"{c.texte}"</Text>
                  <Text style={{ color: "#ec4899", fontSize: 12, fontWeight: "700" }}>— {c.auteur}</Text>
                </View>
              ))}
        </ScrollView>
        <BottomNav screen={screen} setScreen={setScreen} theme={theme} C={C} />
      </View>
    );
  }

  // ═══ LEADERBOARD ═══
  if (screen === "leaderboard") {
    const medals = ["🥇", "🥈", "🥉"];
    return (
      <View style={[st.screen, { backgroundColor: C.bg }]}>
        <StatusBar barStyle={darkMode ? "light-content" : "dark-content"} />
        <View style={st.header}>
          <Text style={[st.appTitle, { color: C.text }]}>🏆 Classement</Text>
        </View>

        {/* Podium top 3 */}
        <View style={st.podium}>
          {[lb[1], lb[0], lb[2]].map((p, i) => {
            const h = [60, 80, 50][i];
            const podColors = ["#9ca3af", "#fbbf24", "#b45309"];
            return (
              <View key={p.nom} style={[st.podCol, i === 1 && { marginBottom: 20 }]}>
                <Text style={{ fontSize: 26 }}>{p.emoji}</Text>
                <Text style={[{ fontSize: 11, fontWeight: "700", marginVertical: 3 }, { color: C.text }]} numberOfLines={1}>{p.nom.split(" ")[0]}</Text>
                <View style={[st.podBase, { backgroundColor: podColors[i], height: h }]}>
                  <Text style={{ fontSize: 18 }}>{medals[i === 1 ? 0 : i === 0 ? 1 : 2]}</Text>
                  <Text style={{ color: "#fff", fontSize: 10, fontWeight: "800" }}>{p.xp} XP</Text>
                </View>
              </View>
            );
          })}
        </View>

        <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 90, gap: 8 }}>
          {lb.map((p, i) => (
            <View key={p.nom} style={[st.lbRow, { backgroundColor: p.isMe ? theme.color + "22" : C.surface, borderColor: p.isMe ? theme.color : C.border }]}>
              <Text style={{ fontSize: 16, width: 28 }}>{medals[i] || (i + 1) + "."}</Text>
              <Text style={{ fontSize: 20 }}>{p.emoji}</Text>
              <Text style={[st.lbName, { color: p.isMe ? theme.color : C.text }]}>{p.nom}</Text>
              <Text style={[st.lbXp, { color: p.isMe ? theme.color : C.muted }]}>{p.xp} XP</Text>
            </View>
          ))}
        </ScrollView>
        <BottomNav screen={screen} setScreen={setScreen} theme={theme} C={C} />
      </View>
    );
  }

  // ═══ PROFIL ═══
  if (screen === "profil") {
    const badges = [
      { emoji: "🌱", label: "Debutant", desc: "Niv. 1", ok: niveau >= 1 },
      { emoji: "⭐", label: "Explorateur", desc: "5 favoris", ok: favoris.length >= 5 },
      { emoji: "🔥", label: "Streak 7j", desc: "7 jours", ok: streak >= 7 },
      { emoji: "💎", label: "Collectionneur", desc: "20 lues", ok: citationsVues.length >= 20 },
      { emoji: "📤", label: "Ambassadeur", desc: "5 partages", ok: false },
      { emoji: "🏆", label: "Champion", desc: "Niv. 5", ok: niveau >= 5 },
      { emoji: "💫", label: "Erudit", desc: "50 lues", ok: citationsVues.length >= 50 },
      { emoji: "👑", label: "Legende", desc: "Niv. 10", ok: niveau >= 10 },
      { emoji: "🎯", label: "Precis", desc: "100+ XP", ok: xp >= 100 },
    ];
    return (
      <View style={[st.screen, { backgroundColor: C.bg }]}>
        <StatusBar barStyle={darkMode ? "light-content" : "dark-content"} />
        <ScrollView contentContainerStyle={{ paddingBottom: 90 }}>
          <View style={st.header}>
            <Text style={[st.appTitle, { color: C.text }]}>👤 Profil</Text>
          </View>
          <View style={{ padding: 20 }}>

            {/* Niveau card */}
            <View style={[st.card2, { backgroundColor: C.surface, borderColor: theme.color + "44" }]}>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 14, marginBottom: 14 }}>
                <View style={[st.lvlCircle, { borderColor: theme.color, backgroundColor: C.surface2 }]}>
                  <Text style={[{ fontSize: 22, fontWeight: "900" }, { color: theme.color }]}>{niveau}</Text>
                  <Text style={{ color: C.muted, fontSize: 10 }}>NIV</Text>
                </View>
                <View>
                  <Text style={[{ fontSize: 17, fontWeight: "800" }, { color: C.text }]}>Lecteur Niv.{niveau}</Text>
                  <Text style={{ color: C.muted, fontSize: 12 }}>{xp} XP total</Text>
                </View>
              </View>
              <View style={[st.xpBg, { backgroundColor: C.surface2 }]}>
                <View style={[st.xpFill, { backgroundColor: theme.color, width: xpProgress + "%" }]} />
              </View>
              <Text style={{ color: C.muted, fontSize: 11, marginTop: 4 }}>{xpProgress}/100 XP vers niveau {niveau + 1}</Text>
            </View>

            {/* Streak */}
            <View style={[st.card2, { backgroundColor: "#1a1200", borderColor: "#f9731644", flexDirection: "row", alignItems: "center", gap: 12 }]}>
              <Text style={{ fontSize: 34 }}>🔥</Text>
              <View>
                <Text style={{ color: "#fff", fontWeight: "800", fontSize: 18 }}>{streak} jours de streak</Text>
                <Text style={{ color: "#9ca3af", fontSize: 12 }}>Continue comme ca !</Text>
              </View>
            </View>

            {/* Notif toggle */}
            <View style={[st.card2, { backgroundColor: C.surface, borderColor: C.border, flexDirection: "row", alignItems: "center" }]}>
              <Text style={{ fontSize: 20, marginRight: 10 }}>⏰</Text>
              <View style={{ flex: 1 }}>
                <Text style={[{ fontWeight: "700", fontSize: 13 }, { color: C.text }]}>Notification 8h du matin</Text>
                <Text style={{ color: C.muted, fontSize: 12 }}>Citation du jour</Text>
              </View>
              <Switch value={notifOn} onValueChange={setNotifOn} trackColor={{ true: theme.color }} thumbColor="#fff" />
            </View>

            {/* Gagner XP */}
            <Text style={[st.secTitle, { color: C.muted }]}>Comment gagner XP</Text>
            {[["📅 Connexion", 50], ["❤️ Favori", 10], ["📤 Partager", 25]].map(([a, v]) => (
              <View key={a} style={[st.xpLine, { borderBottomColor: C.border }]}>
                <Text style={{ color: C.text, fontSize: 13 }}>{a}</Text>
                <Text style={{ color: theme.color, fontWeight: "700" }}>+{v} XP</Text>
              </View>
            ))}

            {/* Badges */}
            <Text style={[st.secTitle, { color: C.muted, marginTop: 18 }]}>Badges ({badges.filter(b => b.ok).length}/{badges.length})</Text>
            <View style={st.badgeGrid}>
              {badges.map((b, i) => (
                <View key={i} style={[st.badgeBox, { backgroundColor: C.surface, borderColor: b.ok ? theme.color + "55" : C.border }, !b.ok && { opacity: 0.3 }]}>
                  <Text style={{ fontSize: 26 }}>{b.emoji}</Text>
                  <Text style={[{ fontSize: 10, fontWeight: "700", marginTop: 3 }, { color: C.text }]}>{b.label}</Text>
                  <Text style={{ color: C.muted, fontSize: 9, textAlign: "center" }}>{b.desc}</Text>
                  {b.ok && <View style={[st.checkDot, { backgroundColor: theme.color }]}><Text style={{ color: "#fff", fontSize: 8 }}>✓</Text></View>}
                </View>
              ))}
            </View>

          </View>
        </ScrollView>
        <BottomNav screen={screen} setScreen={setScreen} theme={theme} C={C} />
      </View>
    );
  }

  return null;
}

const st = StyleSheet.create({
  screen: { flex: 1 },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 20, paddingTop: 54, paddingBottom: 10 },
  appTitle: { fontSize: 22, fontWeight: "800", letterSpacing: -0.5 },
  appSub: { fontSize: 12, marginTop: 2 },
  lvlBadge: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 100, borderWidth: 1.5 },
  xpBg: { flex: 1, height: 6, borderRadius: 100, overflow: "hidden" },
  xpFill: { height: "100%", borderRadius: 100 },
  themeBtn: { flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 100, borderWidth: 1 },
  card: { marginHorizontal: 20, borderRadius: 22, borderWidth: 1, padding: 24, marginBottom: 14, overflow: "hidden" },
  cardTop: { position: "absolute", top: 0, left: 0, right: 0, height: 3 },
  cardText: { fontSize: 17, fontWeight: "600", lineHeight: 26, marginBottom: 14, letterSpacing: -0.3 },
  cardAuthor: { fontSize: 13, fontWeight: "700", marginBottom: 18 },
  actions: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  btn: { width: 44, height: 44, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  btnHeart: { width: 52, height: 52, borderRadius: 16, alignItems: "center", justifyContent: "center" },
  statsRow: { flexDirection: "row", marginHorizontal: 20, borderRadius: 14, borderWidth: 1, marginBottom: 80 },
  statBox: { flex: 1, alignItems: "center", paddingVertical: 12 },
  statVal: { fontSize: 15, fontWeight: "800" },
  statLbl: { fontSize: 10, textTransform: "uppercase", marginTop: 2 },
  bottomNav: { position: "absolute", bottom: 0, left: 0, right: 0, flexDirection: "row", borderTopWidth: 1, paddingBottom: 22, paddingTop: 10 },
  navItem: { flex: 1, alignItems: "center", gap: 2 },
  navLabel: { fontSize: 10, fontWeight: "600" },
  favCard: { borderRadius: 14, borderWidth: 1, padding: 16 },
  podium: { flexDirection: "row", justifyContent: "center", alignItems: "flex-end", paddingHorizontal: 20, marginBottom: 14, gap: 8 },
  podCol: { flex: 1, alignItems: "center" },
  podBase: { width: "100%", borderRadius: 10, alignItems: "center", justifyContent: "center", paddingVertical: 8, gap: 2 },
  lbRow: { flexDirection: "row", alignItems: "center", gap: 10, padding: 12, borderRadius: 12, borderWidth: 1 },
  lbName: { flex: 1, fontSize: 13, fontWeight: "700" },
  lbXp: { fontSize: 13, fontWeight: "700" },
  card2: { borderRadius: 18, borderWidth: 1, padding: 18, marginBottom: 12 },
  lvlCircle: { width: 60, height: 60, borderRadius: 30, borderWidth: 3, alignItems: "center", justifyContent: "center" },
  secTitle: { fontSize: 11, fontWeight: "700", textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 },
  xpLine: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 10, borderBottomWidth: 1 },
  badgeGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  badgeBox: { width: (width - 60) / 3, borderRadius: 12, padding: 10, alignItems: "center", borderWidth: 1, position: "relative" },
  checkDot: { position: "absolute", top: 5, right: 5, width: 15, height: 15, borderRadius: 8, alignItems: "center", justifyContent: "center" },
  lvlOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.75)", alignItems: "center", justifyContent: "center" },
  lvlBox: { backgroundColor: "#111827", borderRadius: 24, padding: 32, alignItems: "center", borderWidth: 2, width: width * 0.78 },
  lvlTitle: { color: "#fff", fontSize: 30, fontWeight: "900", letterSpacing: -1, marginTop: 10 },
  lvlSub: { fontSize: 17, fontWeight: "800", marginTop: 4 },
  lvlDesc: { color: "#9ca3af", fontSize: 13, marginTop: 8 },
  xpNotif: { position: "absolute", top: 100, alignSelf: "center", paddingHorizontal: 16, paddingVertical: 8, borderRadius: 100, zIndex: 999 },
  xpNotifTxt: { color: "#fff", fontWeight: "700", fontSize: 13 },
});
