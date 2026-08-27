import type { Contraparte, Organizacion } from "@/lib/types";

export const ORGANIZACION: Organizacion = {
  nombre: "Exportaciones Andinas S.A.S",
  sigla: "EA",
  nit: "900.482.331-7",
  ciudad: "Medellín",
  productos: ["cafe", "flores", "banano"],
};

export const CONTRAPARTES: Contraparte[] = [
  { id: "hamburg-coffee", tipo: "comprador", nombre: "Hamburg Coffee GmbH", pais: "DE" },
  { id: "bloemenhuis", tipo: "comprador", nombre: "Bloemenhuis BV", pais: "NL" },
  { id: "fresh-imports-mia", tipo: "comprador", nombre: "Fresh Imports Miami LLC", pais: "US" },
  { id: "ny-roasters", tipo: "comprador", nombre: "Hudson Roasters Co.", pais: "US" },
  { id: "antwerp-fruit", tipo: "comprador", nombre: "Antwerp Fruit Trading NV", pais: "BE" },
  { id: "yokohama-trade", tipo: "comprador", nombre: "Yokohama Trade K.K.", pais: "JP" },
  { id: "msc", tipo: "naviera", nombre: "MSC", pais: "CH" },
  { id: "hapag", tipo: "naviera", nombre: "Hapag-Lloyd", pais: "DE" },
  { id: "maersk", tipo: "naviera", nombre: "Maersk", pais: "DK" },
  { id: "aduanimex", tipo: "agencia_aduanas", nombre: "Aduanimex S.A.S", pais: "CO" },
  { id: "finca-el-vergel", tipo: "finca", nombre: "Finca El Vergel", pais: "CO" },
  { id: "finca-la-esmeralda", tipo: "finca", nombre: "Finca La Esmeralda", pais: "CO" },
];
