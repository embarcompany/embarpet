import type { ContentLocale } from "../../i18n/locale";
import type { DestinationSlug } from "./destination-content";

type DestinationSeoEntry = { title: string; description: string };

/**
 * Título e descrição de cada LP de destino por idioma.
 * Os valores pt-BR espelham o mapa `pages` de scripts/prerender.mjs (destinos/*); mantenha os dois em sincronia.
 */
export const destinationSeo: Record<ContentLocale, Record<DestinationSlug, DestinationSeoEntry>> = {
  "pt-BR": {
    "estados-unidos": { title: "Levar Pet para os Estados Unidos | Embarpet", description: "Comece a planejar a viagem do seu pet para os Estados Unidos com uma análise da rota, do perfil do animal e dos próximos passos." },
    portugal: { title: "Transporte Internacional de Pets para Portugal | Embarpet", description: "Planeje o transporte internacional do seu pet para Portugal com análise de rota, microchip ISO, vacina antirrábica, sorologia e CVI." },
    espanha: { title: "Transporte Internacional de Pets para a Espanha | Embarpet", description: "Planeje a viagem do seu pet para a Espanha com análise de requisitos da União Europeia, sorologia de raiva, CVI e coordenação de voo." },
    italia: { title: "Transporte Internacional de Pets para a Itália | Embarpet", description: "Planeje o transporte do seu pet para a Itália com análise de rota, requisitos sanitários da União Europeia, sorologia e CVI." },
    argentina: { title: "Transporte Internacional de Pets para a Argentina | Embarpet", description: "Planeje a viagem do seu pet para a Argentina com regras Senasa / Mercosul, vacinação, atestado de saúde e CVI." },
    uruguai: { title: "Transporte Internacional de Pets para o Uruguai | Embarpet", description: "Planeje a viagem do seu pet para o Uruguai com análise de normas sanitárias MGAP, vacinas, CVI e logística de transporte." },
    paraguai: { title: "Transporte Internacional de Pets para o Paraguai | Embarpet", description: "Planeje o transporte internacional do seu pet para o Paraguai com suporte em documentação Mercosul, CVI e análise de rota." },
  },
  en: {
    "estados-unidos": { title: "Pet Travel to the United States | Embarpet", description: "Start planning your pet’s trip to the United States with an assessment of the route, your pet’s profile and the next steps." },
    portugal: { title: "International Pet Transport to Portugal | Embarpet", description: "Plan your pet’s international move to Portugal with route analysis, ISO microchip, rabies vaccine, rabies titer test and CVI." },
    espanha: { title: "International Pet Transport to Spain | Embarpet", description: "Plan your pet’s trip to Spain with a review of European Union requirements, rabies titer testing, CVI and flight coordination." },
    italia: { title: "International Pet Transport to Italy | Embarpet", description: "Plan your pet’s move to Italy with route analysis, European Union health requirements, rabies titer test and CVI." },
    argentina: { title: "International Pet Transport to Argentina | Embarpet", description: "Plan your pet’s trip to Argentina under Senasa / Mercosul rules, with vaccinations, health certificate and CVI." },
    uruguai: { title: "International Pet Transport to Uruguay | Embarpet", description: "Plan your pet’s trip to Uruguay with a review of MGAP health rules, vaccinations, CVI and transport logistics." },
    paraguai: { title: "International Pet Transport to Paraguay | Embarpet", description: "Plan your pet’s international move to Paraguay with support on Mercosul documentation, CVI and route analysis." },
  },
  es: {
    "estados-unidos": { title: "Viajar con tu mascota a Estados Unidos | Embarpet", description: "Comienza a planificar el viaje de tu mascota a Estados Unidos con un análisis de la ruta, del perfil del animal y de los próximos pasos." },
    portugal: { title: "Transporte internacional de mascotas a Portugal | Embarpet", description: "Planifica el transporte internacional de tu mascota a Portugal con análisis de ruta, microchip ISO, vacuna antirrábica, serología y CVI." },
    espanha: { title: "Transporte internacional de mascotas a España | Embarpet", description: "Planifica el viaje de tu mascota a España con análisis de los requisitos de la Unión Europea, serología de rabia, CVI y coordinación del vuelo." },
    italia: { title: "Transporte internacional de mascotas a Italia | Embarpet", description: "Planifica el transporte de tu mascota a Italia con análisis de ruta, requisitos sanitarios de la Unión Europea, serología y CVI." },
    argentina: { title: "Transporte internacional de mascotas a Argentina | Embarpet", description: "Planifica el viaje de tu mascota a Argentina con las normas de Senasa / Mercosur, vacunación, certificado de salud y CVI." },
    uruguai: { title: "Transporte internacional de mascotas a Uruguay | Embarpet", description: "Planifica el viaje de tu mascota a Uruguay con análisis de las normas sanitarias del MGAP, vacunas, CVI y logística de transporte." },
    paraguai: { title: "Transporte internacional de mascotas a Paraguay | Embarpet", description: "Planifica el transporte internacional de tu mascota a Paraguay con apoyo en la documentación Mercosur, CVI y análisis de ruta." },
  },
  ja: {
    "estados-unidos": { title: "アメリカ合衆国へのペット渡航 | Embarpet", description: "ルート、ペットの状況、次のステップを確認しながら、アメリカ合衆国へのペットの渡航準備を始めましょう。" },
    portugal: { title: "ポルトガルへのペット国際輸送 | Embarpet", description: "ルート分析、ISO規格マイクロチップ、狂犬病ワクチン、抗体検査、CVIまで、ポルトガルへのペットの国際輸送を計画します。" },
    espanha: { title: "スペインへのペット国際輸送 | Embarpet", description: "EUの要件確認、狂犬病抗体検査、CVI、フライト調整まで、スペインへのペットの渡航を計画します。" },
    italia: { title: "イタリアへのペット国際輸送 | Embarpet", description: "ルート分析、EUの衛生要件、抗体検査、CVIまで、イタリアへのペットの輸送を計画します。" },
    argentina: { title: "アルゼンチンへのペット国際輸送 | Embarpet", description: "Senasa / Mercosulの規則、ワクチン接種、健康証明書、CVIに沿って、アルゼンチンへのペットの渡航を計画します。" },
    uruguai: { title: "ウルグアイへのペット国際輸送 | Embarpet", description: "MGAPの衛生規則、ワクチン、CVI、輸送手配を確認しながら、ウルグアイへのペットの渡航を計画します。" },
    paraguai: { title: "パラグアイへのペット国際輸送 | Embarpet", description: "Mercosulの書類、CVI、ルート分析のサポートとともに、パラグアイへのペットの国際輸送を計画します。" },
  },
};
