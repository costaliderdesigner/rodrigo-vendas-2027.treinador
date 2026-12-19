import { LeadProvider } from "./LeadDialog";
import * as S from "./Sections";

export default function Landing() {
  return (
    <LeadProvider>
      <S.Header />
      <main>
        <S.Hero /><S.Confianca /><S.Quebra /><S.Experiencia /><S.Sobre /><S.Metodologia /><S.Prova /><S.ParaQuem /><S.Passos /><S.Conversao /><S.Duvidas />
      </main>
      <S.Rodape />
      <S.Flutuante />
    </LeadProvider>
  );
}
