import omaKuva from "../assets/mäpieni.jpg";

function MeCard({ lang = "fi" }) {
  return (
    <div className="me-card">
      <img
        src={omaKuva}
        alt="Aapeli Nilasto"
        style={{
          width: "80%",
          height: "auto",
          borderRadius: "5px",
          marginTop: "1rem",
        }}
      />
      <h2>Aapeli Nilasto</h2>
      <p>
        {lang === "fi"
          ? "IT-tradenomi (BBA), jonka vahvuutena ovat ohjelmistojen laadunvarmistus (QA), testausautomaatio sekä full-stack-kehitys (TypeScript, Python, React). Intohimona luotettavien, turvallisten ja toimivien verkkosovellusten rakentaminen ja testaaminen."
          : "BBA in Business IT specializing in software quality assurance (QA), test automation, and full-stack development (TypeScript, Python, React). Passionate about building and testing reliable, secure, and efficient web applications."}
      </p>
    </div>
  );
}

export default MeCard;
