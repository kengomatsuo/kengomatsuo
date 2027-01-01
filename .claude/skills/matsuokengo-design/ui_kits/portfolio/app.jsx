/* matsuokengo.com UI kit — app root */
const { useState: useStateA } = React;

function App() {
  const [lang, setLang] = useStateA("en");
  const t = MK_DATA[lang];
  const P = MK_DATA.projects;
  return (
    <React.Fragment>
      <Nav lang={lang} setLang={setLang} />
      <main>
        <Hero t={t} lang={lang} />
        <Section id="personal" name="personal" items={P.personal} lang={lang} />
        <Section id="client-work" name="work" alt items={P.work} lang={lang} />
        <Section id="school" name="school" slim items={P.school} lang={lang} />
        <Research t={t} lang={lang} />
      </main>
      <BackToTop />
      <Footer />
    </React.Fragment>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
