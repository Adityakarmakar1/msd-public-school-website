import { teachers2026 } from "@/lib/teachers";

const base = "https://msdpublicschoolsidki.in/wp-content/uploads";
const docs2026: [string, string][] = [
  ["Affiliation / upgradation letter", `${base}/2026/09/letter.pdf`],
  ["Societies / Trust / Company registration certificate", `${base}/2026/09/trust-deed.pdf`],
  ["No Objection Certificate (NOC) — State Govt./UT", `${base}/2026/09/NOC-STATE.pdf`],
  ["Recognition certificate under RTE Act, 2009", `${base}/2026/09/msd-bsa.pdf`],
  ["Building safety certificate (National Building Code)", `${base}/2026/10/NBC.pdf`],
  ["Fire safety certificate", `${base}/2026/09/FIRE-NOC.pdf`],
  ["DEO certificate / self-certification", `${base}/2026/10/SELF.pdf`],
  ["Water, health and sanitation certificates", `${base}/2026/09/WATER.pdf`],
  ["Fee structure of the school", `${base}/2026/09/FEE.pdf`],
  ["Annual academic calendar", `${base}/2026/09/ACADEMIC.pdf`],
  ["List of School Management Committee (SMC)", `${base}/2026/09/School-Management-Committee.pdf`],
  ["List of Parents Teachers Association (PTA) members", `${base}/2026/09/Parents-Teachers-Association-List.pdf`],
];

export default function Disclosure() {
  return (
    <div className="prose" style={{ maxWidth: "none" }}>
      <h2>Documents</h2>
      <div className="doc-links">
        <a className="doc-link" href={`${base}/2026/10/MPD.pdf`}>
          Mandatory Public Disclosure 2026 (SARAS 7.0) — PDF <span>Download ↓</span>
        </a>
        <a className="doc-link" href={`${base}/2024/06/MPD.pdf`}>
          Mandatory Public Disclosure 2024 (SARAS 5.0) — archive PDF <span>Download ↓</span>
        </a>
      </div>
      <p>
        The HTML summary below mirrors the 2026 disclosure for readability. The signed
        PDF above remains the official document. Document links point to the school’s
        existing uploads until the original files are migrated and verified.
      </p>

      <h2>A. General Information (2026)</h2>
      <div className="table-scroll"><table className="data">
        <tbody>
          <tr><th scope="row">Name of the school</th><td>MSD PUBLIC SCHOOL</td></tr>
          <tr><th scope="row">Affiliation No.</th><td>2134233</td></tr>
          <tr><th scope="row">School Code</th><td>80187</td></tr>
          <tr><th scope="row">Complete address with PIN</th><td>Muzaffarnagar Saharanpur Road, Sidki, Saharanpur, Saharanpur, Uttar Pradesh — 247551</td></tr>
          <tr><th scope="row">Principal</th><td>Minakshi Dhiman — MA, BEd</td></tr>
          <tr><th scope="row">School email (as printed in 2026 disclosure)</th><td>msdpskool@gmail.com</td></tr>
          <tr><th scope="row">Contact details</th><td>8439359002</td></tr>
        </tbody>
      </table></div>

      <h2>B &amp; C. Documents, Result and Academics (2026)</h2>
      <div className="doc-links">
        {docs2026.map(([label, href]) => (
          <a key={href} className="doc-link" href={href}>{label} <span>PDF ↓</span></a>
        ))}
      </div>
      <p>Last three-year result of the board examination: <strong>not provided in the source disclosure</strong> (the link cell is blank in the 2026 document).</p>

      <h2>D. Staff — Teaching (2026)</h2>
      <div className="table-scroll"><table className="data">
        <tbody>
          <tr><th scope="row">Principal</th><td>1</td></tr>
          <tr><th scope="row">Total number of teachers</th><td>51 (PGT 11 · TGT 14 · PRT 18)</td></tr>
          <tr><th scope="row">Teachers-section ratio</th><td>1.5</td></tr>
          <tr><th scope="row">Special educator</th><td>1</td></tr>
          <tr><th scope="row">Counsellor and wellness teacher</th><td>1</td></tr>
        </tbody>
      </table></div>

      <h2>Board Results — Class X and Class XII</h2>
      <p>
        The result tables in both the 2026 and 2024 disclosure documents are blank.
        Results are therefore shown here as <strong>not provided in the source
        disclosure</strong> — no pass percentage is claimed.
      </p>

      <h2>E. School Infrastructure (2026)</h2>
      <div className="table-scroll"><table className="data">
        <tbody>
          <tr><th scope="row">Total campus area</th><td>6162 sq m</td></tr>
          <tr><th scope="row">Classrooms</th><td>34, of 46.8 sq m</td></tr>
          <tr><th scope="row">Laboratories incl. computer labs</th><td>5, of 46.8 sq m</td></tr>
          <tr><th scope="row">Internet facility</th><td>Yes</td></tr>
          <tr><th scope="row">Girls toilets</th><td>4</td></tr>
          <tr><th scope="row">Boys toilets</th><td>4</td></tr>
          <tr><th scope="row">Inspection video</th>
            <td><a href="https://www.youtube.com/watch?v=1h2IAnjpyxU" rel="noreferrer">Watch on YouTube</a></td></tr>
        </tbody>
      </table></div>

      <h2>F. Teacher Details (2026 disclosure, as printed)</h2>
      <div className="table-scroll"><table className="data">
        <thead><tr><th>#</th><th>Name of the teacher</th><th>Designation</th><th>Qualification</th></tr></thead>
        <tbody>
          {teachers2026.map(([name, designation, qualification], i) => (
            <tr key={i}><td>{i + 1}</td><td>{name}</td><td>{designation}</td><td>{qualification}</td></tr>
          ))}
        </tbody>
      </table></div>

      <h2>2024 disclosure (archive)</h2>
      <p>
        The 2024 document (SARAS 5.0) records 23 teachers (PGT 01, TGT 05, PRT 16),
        campus area 6162.38 sq m, classrooms 15 &amp; 47, laboratories 6 &amp; 56,
        girls toilets 08 and boys toilets 10, with affiliation number and school code
        left blank. It is preserved above as an archive; the 2026 document is the
        current disclosure.
      </p>
    </div>
  );
}
