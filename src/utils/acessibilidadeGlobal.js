import React from "react";
import { Platform, StyleSheet, Text, TextInput } from "react-native";
import { coresClaro, coresEscuro } from "../theme";

// Mapa de cores claras -> equivalente escuro (preservando laranjas e vermelho da marca)
const MAPA_HEX_ESCURO = {
  "#ffffff": "#181818",
  "#fff": "#181818",
  "#fffcf7": coresEscuro.fundoCartaoLogin,
  "#f0f0f0": coresEscuro.fundoCartao,
  "#f4f4f4": coresEscuro.fundoCirculo,
  "#f5f5f5": coresEscuro.fundoBusca,
  "#f5f6f9": coresEscuro.fundoSeletor,
  "#f1f5f9": "#2A2F3A", // pílula "Novo" do LojaCard
  "#fef3c7": "#3D2E12", // pílula de nota/avaliação do LojaCard
  "#f3f4f3": coresEscuro.bordaCampo,
  "#f3f3f3": coresEscuro.divisor,
  "#e9ecef": "#2E2E2E",
  "#ecedef": "#2E2E2E",
  "#dcdcdc": "#333333",
  "#eaeaea": "#333333",
  "#f1f3f5": "#2A2A2A",
  "#dee2e6": "#3A3A3A",
  "#fff2d0": "#3A2E14",
  "#fff4ef": coresEscuro.fundoBotaoSecundario,
  "#ffecec": coresEscuro.fundoVerMais,
  "#404040": coresEscuro.textoTitulo,
  "#5b5b5b": coresEscuro.textoSecundario,
  "#000000": coresEscuro.textoAtivo,
  "#000": coresEscuro.textoAtivo,
  "#6c7278": coresEscuro.textoRotulo,
  "#232447": coresEscuro.textoLogin,
  "#1a1c1e": coresEscuro.textoCampo,
  "#7d7d91": coresEscuro.textoSeletorInativo,
  "#717171": coresEscuro.textoRaio,
  "#64748b": "#CBD5E1", // texto "Novo"
  "#94a3b8": "#CBD5E1", // estrela "Novo"
  "#b45309": "#FBBF24", // texto "4.9 (27)"
  "#666666": "#B8BCC2",
  "#495057": "#D1D5DB",
  "#212529": "#E5E7EB",
  "#d93025": coresEscuro.erro,
};

// Cores RGB usadas pelo react-native-web nas classes geradas
const MAPA_RGB_FUNDO_ESCURO = {
  "rgb(255, 255, 255)": "#161616",
  "rgba(255, 255, 255, 1)": "#161616",
  "rgb(255, 252, 247)": "#1E1E1E",
  "rgb(240, 240, 240)": "#242424",
  "rgb(244, 244, 244)": "#2A2A2A",
  "rgb(245, 245, 245)": "#262626",
  "rgb(245, 246, 249)": "#262626",
  "rgb(241, 245, 249)": "#2A2F3A", // pílula "Novo"
  "rgb(254, 243, 199)": "#3D2E12", // pílula "4.9 (27)"
  "rgb(241, 243, 245)": "#2A2A2A",
  "rgb(255, 242, 208)": "#3A2E14",
  "rgb(255, 244, 239)": "#2E201C",
  "rgb(255, 236, 236)": "#3B1D1D",
};

const MAPA_RGB_TEXTO_ESCURO = {
  "rgb(64, 64, 64)": "#F3F4F6",
  "rgb(35, 36, 71)": "#F3F4F6",
  "rgb(26, 28, 30)": "#F9FAFB",
  "rgb(0, 0, 0)": "#FFFFFF",
  "rgba(0, 0, 0, 1)": "#FFFFFF",
  "rgb(33, 37, 41)": "#F3F4F6",
  "rgb(91, 91, 91)": "#B8BCC2",
  "rgb(108, 114, 120)": "#A1A7B0",
  "rgb(113, 113, 113)": "#B8BCC2",
  "rgb(125, 125, 145)": "#A1A1AA",
  "rgb(100, 116, 139)": "#CBD5E1", // texto "Novo"
  "rgb(148, 163, 184)": "#CBD5E1", // estrela "Novo"
  "rgb(180, 83, 9)": "#FBBF24", // texto "4.9 (27)"
  "rgb(102, 102, 102)": "#B8BCC2",
  "rgb(73, 80, 87)": "#D1D5DB",
};

const MAPA_RGB_BORDA_ESCURO = {
  "rgb(243, 244, 243)": "#333333",
  "rgb(233, 236, 239)": "#2E2E2E",
  "rgb(236, 237, 239)": "#2E2E2E",
  "rgb(220, 220, 220)": "#333333",
  "rgb(222, 226, 230)": "#383838",
  "rgb(243, 243, 243)": "#2E2E2E",
  "rgb(234, 234, 234)": "#333333",
  "rgb(236, 236, 236)": "#333333",
};

function traduzirCorParaEscuro(valor) {
  if (typeof valor !== "string") return valor;
  const chave = valor.trim().toLowerCase();
  return MAPA_HEX_ESCURO[chave] || valor;
}

function adaptarObjetoEstilo(estilo, tema, fatorFonte) {
  if (!estilo || typeof estilo !== "object") return estilo;
  if (Array.isArray(estilo)) {
    return estilo.map((item) => adaptarObjetoEstilo(item, tema, fatorFonte));
  }

  const novo = { ...estilo };

  if (tema === "escuro") {
    const propsCor = [
      "backgroundColor",
      "color",
      "borderColor",
      "borderTopColor",
      "borderBottomColor",
      "borderLeftColor",
      "borderRightColor",
    ];
    for (const prop of propsCor) {
      if (novo[prop]) {
        novo[prop] = traduzirCorParaEscuro(novo[prop]);
      }
    }
  }

  if (fatorFonte !== 1 && typeof novo.fontSize === "number") {
    novo.fontSize = Math.round(novo.fontSize * fatorFonte * 10) / 10;
    if (typeof novo.lineHeight === "number") {
      novo.lineHeight = Math.round(novo.lineHeight * fatorFonte * 10) / 10;
    }
  }

  return novo;
}

let estadoAtual = { tema: "claro", fatorFonte: 1 };
let instalado = false;
let observadorHead = null;

// --- SOLUÇÃO WEB (react-native-web) ---
function gerarRegrasClassesWeb() {
  const regras = [];
  if (typeof document === "undefined") return "";

  for (const sheet of Array.from(document.styleSheets)) {
    if (sheet.ownerNode?.id === "na-esquina-acessibilidade-css") continue;
    let cssRules;
    try {
      cssRules = sheet.cssRules;
    } catch {
      continue;
    }
    if (!cssRules) continue;

    for (const rule of Array.from(cssRules)) {
      if (!rule.selectorText || !rule.style) continue;

      const bg = rule.style.backgroundColor?.trim().toLowerCase();
      if (bg && MAPA_RGB_FUNDO_ESCURO[bg]) {
        regras.push(
          `#root ${rule.selectorText} { background-color: ${MAPA_RGB_FUNDO_ESCURO[bg]} !important; }`
        );
      }

      const color = rule.style.color?.trim().toLowerCase();
      if (color && MAPA_RGB_TEXTO_ESCURO[color]) {
        regras.push(
          `#root ${rule.selectorText} { color: ${MAPA_RGB_TEXTO_ESCURO[color]} !important; }`
        );
      }

      const borderProps = [
        ["borderColor", "border-color"],
        ["borderTopColor", "border-top-color"],
        ["borderBottomColor", "border-bottom-color"],
        ["borderLeftColor", "border-left-color"],
        ["borderRightColor", "border-right-color"],
      ];
      for (const [jsProp, cssProp] of borderProps) {
        const bVal = rule.style[jsProp]?.trim().toLowerCase();
        if (bVal && MAPA_RGB_BORDA_ESCURO[bVal]) {
          regras.push(
            `#root ${rule.selectorText} { ${cssProp}: ${MAPA_RGB_BORDA_ESCURO[bVal]} !important; }`
          );
        }
      }
    }
  }

  return regras.join("\n");
}

function aplicarEstilosWeb(tema, fatorFonte) {
  if (Platform.OS !== "web" || typeof document === "undefined") return;

  const STYLE_ID = "na-esquina-acessibilidade-css";
  let styleEl = document.getElementById(STYLE_ID);
  if (!styleEl) {
    styleEl = document.createElement("style");
    styleEl.id = STYLE_ID;
    document.head.appendChild(styleEl);
  }

  const cssFonte =
    fatorFonte !== 1
      ? `
      #root [dir="auto"],
      #root input,
      #root textarea,
      #root select,
      #root button span {
        zoom: ${fatorFonte} !important;
      }
    `
      : "";

  const cssTema =
    tema === "escuro"
      ? `
      html, body, #root {
        background-color: #121212 !important;
        color-scheme: dark;
      }

      ${gerarRegrasClassesWeb()}

      /* Preserva exatamente o vermelho (#FF3131) e o laranja (#FF8800) em textos e ícones */
      #root [style*="color: rgb(255, 49, 49)"] {
        color: #FF3131 !important;
      }
      #root [style*="color: rgb(255, 136, 0)"] {
        color: #FF8800 !important;
      }

      /* Mantém os degradês laranjas claros com texto escuro legível */
      #root [style*="linear-gradient"] [dir="auto"] {
        color: #2B2618 !important;
      }

      /* Inputs e placeholders visíveis no escuro */
      #root input,
      #root textarea {
        color: #F9FAFB !important;
      }
      #root input::placeholder,
      #root textarea::placeholder {
        color: #9CA3AF !important;
      }
    `
      : `
      html, body, #root {
        background-color: #FFFFFF !important;
        color-scheme: light;
      }
    `;

  styleEl.textContent = `${cssFonte}\n${cssTema}`;

  // Garante que novas classes injetadas pelo react-native-web após navegar recebam o modo escuro
  if (!observadorHead && document.head) {
    observadorHead = new MutationObserver((mutations) => {
      if (estadoAtual.tema !== "escuro") return;
      const adicionouStyle = mutations.some((m) =>
        Array.from(m.addedNodes).some(
          (n) => n.nodeName === "STYLE" && n.id !== STYLE_ID
        )
      );
      if (adicionouStyle) {
        aplicarEstilosWeb(estadoAtual.tema, estadoAtual.fatorFonte);
      }
    });
    observadorHead.observe(document.head, { childList: true });
  }
}

export function instalarInterceptadorAcessibilidade() {
  if (instalado) return;
  instalado = true;

  if (Platform.OS === "web") return;

  // --- SOLUÇÃO NATIVA (Android / iOS) ---
  const originalCreate = StyleSheet.create.bind(StyleSheet);
  StyleSheet.create = (stylesObj) => {
    const base = originalCreate(stylesObj);
    const proxy = {};

    Object.keys(base).forEach((key) => {
      Object.defineProperty(proxy, key, {
        enumerable: true,
        get() {
          const original = StyleSheet.flatten(base[key]);
          if (estadoAtual.tema === "claro" && estadoAtual.fatorFonte === 1) {
            return base[key];
          }
          return adaptarObjetoEstilo(
            original,
            estadoAtual.tema,
            estadoAtual.fatorFonte
          );
        },
      });
    });

    return proxy;
  };

  const originalTextRender = Text.render;
  if (originalTextRender) {
    Text.render = function (...args) {
      const origin = originalTextRender.apply(this, args);
      if (estadoAtual.tema === "claro" && estadoAtual.fatorFonte === 1) {
        return origin;
      }
      const flat = StyleSheet.flatten(origin.props.style) || {};
      const extra = {};

      if (estadoAtual.fatorFonte !== 1 && !flat.fontSize) {
        extra.fontSize = Math.round(14 * estadoAtual.fatorFonte * 10) / 10;
      }
      if (estadoAtual.tema === "escuro") {
        extra.color = flat.color
          ? traduzirCorParaEscuro(flat.color)
          : coresEscuro.textoTitulo;
      }

      if (Object.keys(extra).length === 0) return origin;
      return React.cloneElement(origin, {
        style: [origin.props.style, extra],
      });
    };
  }

  const originalInputRender = TextInput.render;
  if (originalInputRender) {
    TextInput.render = function (...args) {
      const origin = originalInputRender.apply(this, args);
      if (estadoAtual.tema === "claro" && estadoAtual.fatorFonte === 1) {
        return origin;
      }
      const flat = StyleSheet.flatten(origin.props.style) || {};
      const extra = {};

      if (estadoAtual.fatorFonte !== 1 && !flat.fontSize) {
        extra.fontSize = Math.round(14 * estadoAtual.fatorFonte * 10) / 10;
      }
      if (estadoAtual.tema === "escuro") {
        extra.color = flat.color
          ? traduzirCorParaEscuro(flat.color)
          : coresEscuro.textoCampo;
      }

      return React.cloneElement(origin, {
        placeholderTextColor:
          estadoAtual.tema === "escuro"
            ? coresEscuro.icone
            : origin.props.placeholderTextColor,
        style: [origin.props.style, extra],
      });
    };
  }
}

export function atualizarEstadoGlobalAcessibilidade(tema, fatorFonte) {
  estadoAtual = { tema, fatorFonte };
  aplicarEstilosWeb(tema, fatorFonte);
  if (Platform.OS === "web" && typeof requestAnimationFrame !== "undefined") {
    requestAnimationFrame(() => aplicarEstilosWeb(tema, fatorFonte));
  }
}

export function obterPaletaAtual(tema) {
  return tema === "escuro" ? coresEscuro : coresClaro;
}