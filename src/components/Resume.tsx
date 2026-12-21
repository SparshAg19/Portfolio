import { Download } from "lucide-react";

export default function Resume() {
  const file = "Sparsh-Agarwal-Resume.pdf";
  return (
    <a href={`/${file}`} download={file} data-keywords="resume cv pdf">
      Download résumé <Download size={17} />
    </a>
  );
}
