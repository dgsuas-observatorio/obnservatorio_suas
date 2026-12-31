/* ==========================================================================
   Observatório SUAS — CATÁLOGO DE PAINÉIS
   --------------------------------------------------------------------------
   ESTE É O ÚNICO ARQUIVO DO DIA A DIA.
   Para incluir, trocar ou remover um painel, edite apenas as listas abaixo.
   ========================================================================== */


/* ---------------------------------------------------------------------------
   1. CONFIGURAÇÃO DO SITE
   Campos opcionais. Deixe "" para o site simplesmente não exibir o item.
--------------------------------------------------------------------------- */
window.OBSERVATORIO = {
  // Aparece no selo do topo. Ex.: "Atualizado em dezembro de 2026".
  atualizadoEm: "",

  // E-mail ou telefone do DPEI, exibido no rodapé. Ex.: "dpei@portovelho.ro.gov.br".
  contato: ""
};


/* ---------------------------------------------------------------------------
   2. TEMAS E PAINÉIS (Power BI)

   Campos de um TEMA
     titulo    Nome exibido no menu, nos cartões e nas migalhas.
     icone     Um dos ícones da sprite em index.html.
     eixo      Agrupa os temas nos filtros da página inicial.
     cor       "azul" | "verde" | "amarelo"  (tons do brasão da Prefeitura).
     descricao Uma frase curta, mostrada no cartão da página inicial.
     paineis   Lista de { titulo, url }. A ordem aqui é a ordem no site.
--------------------------------------------------------------------------- */

window.CATALOGO = [

  {
    titulo: "CadÚnico",
    icone: "i-identidade",
    eixo: "CadÚnico",
    cor: "amarelo",
    descricao: "Perfil das famílias e pessoas cadastradas, cobertura e programas sociais no CadÚnico em Porto Velho.",
    paineis: [
      {
        titulo: "Familias Pessoas",
        url: "https://app.powerbi.com/view?r=eyJrIjoiN2M1N2Q0NWEtMDlmNC00MWMzLTg0MjctZmFjZTZhOTYwMjY3IiwidCI6IjU1ZDQ0MWRkLTQ1MzgtNGI1Yi04YjRiLTA4YjM3OTEzYTk5MyJ9"
      }
    ]
  },

  {
    titulo: "Assistencia social",
    icone: "i-radar",
    eixo: "Assistencia social",
    cor: "azul",
    descricao: "Atendimentos do Plantão Social, migração e origem, busca ativa no CadÚnico e encaminhamentos na rede.",
    paineis: [
      {
        titulo: "Plantao Panorama Geral",
        url: "https://app.powerbi.com/view?r=eyJrIjoiOGNiMWFhZjctM2JlMC00MmQ2LWI0MWUtOGY2NDZmMTk3YjA4IiwidCI6IjU1ZDQ0MWRkLTQ1MzgtNGI1Yi04YjRiLTA4YjM3OTEzYTk5MyJ9"
      },
      {
        titulo: "Plantao Migracao Origem",
        url: "https://app.powerbi.com/view?r=eyJrIjoiY2FlZmQzZjAtMzA1OC00ZmYzLTgyYzItYWMxYTNmZTIyY2FlIiwidCI6IjU1ZDQ0MWRkLTQ1MzgtNGI1Yi04YjRiLTA4YjM3OTEzYTk5MyJ9"
      },
      {
        titulo: "Plantao CadUnico Renda Bairros",
        url: "https://app.powerbi.com/view?r=eyJrIjoiNzQ1Mjc2NDYtMjAxNi00NDljLTlmYTEtNTRhMzI0MDI2NzYxIiwidCI6IjU1ZDQ0MWRkLTQ1MzgtNGI1Yi04YjRiLTA4YjM3OTEzYTk5MyJ9"
      },
      {
        titulo: "Plantao Motivos Encaminhamentos",
        url: "https://app.powerbi.com/view?r=eyJrIjoiMTNlOWU4MzEtNjNjMS00NTM2LTk3OTUtM2MxNmQxMjVhNjY4IiwidCI6IjU1ZDQ0MWRkLTQ1MzgtNGI1Yi04YjRiLTA4YjM3OTEzYTk5MyJ9"
      }
    ]
  },

  {
    titulo: "Creas",
    icone: "i-escudo",
    eixo: "Creas",
    cor: "marinho",
    descricao: "Média complexidade (RMA CREAS): acompanhamento PAEFI, violações de direitos, abordagem social e MSE.",
    paineis: [
      {
        titulo: "PAEFI",
        url: "https://app.powerbi.com/view?r=eyJrIjoiMzZlNWU5NDYtZjUxOC00NDZlLWI0ZTEtOTUxYTk5ZTE5M2U3IiwidCI6IjU1ZDQ0MWRkLTQ1MzgtNGI1Yi04YjRiLTA4YjM3OTEzYTk5MyJ9"
      },
      {
        titulo: "Violacoes Direitos",
        url: "https://app.powerbi.com/view?r=eyJrIjoiMmZjMmJhMmUtZmE3NS00NzkyLTg4OTctMWUwNWFlMTg4NTk4IiwidCI6IjU1ZDQ0MWRkLTQ1MzgtNGI1Yi04YjRiLTA4YjM3OTEzYTk5MyJ9"
      },
      {
        titulo: "Abordagem Social MSE",
        url: "https://app.powerbi.com/view?r=eyJrIjoiYzI3YjBiZDktZDExYy00ZGFkLTgwZjEtNWYyZjlmZjAwZmFiIiwidCI6IjU1ZDQ0MWRkLTQ1MzgtNGI1Yi04YjRiLTA4YjM3OTEzYTk5MyJ9"
      }
    ]
  },

  {
    titulo: "Cras",
    icone: "i-casa",
    eixo: "Cras",
    cor: "verde",
    descricao: "Proteção Social Básica (RMA CRAS): PAIF, atendimentos particularizados, SCFV, benefícios eventuais e Bolsa Família.",
    paineis: [
      {
        titulo: "PAIF Familias",
        url: "https://app.powerbi.com/view?r=eyJrIjoiNzExZjQxMjgtZTNmMC00NDkxLThiMmItOGZmNDQxMWUxOThiIiwidCI6IjU1ZDQ0MWRkLTQ1MzgtNGI1Yi04YjRiLTA4YjM3OTEzYTk5MyJ9"
      },
      {
        titulo: "Atendimentos SCFV",
        url: "https://app.powerbi.com/view?r=eyJrIjoiMWYxNTJkYjQtZmEwNi00MGZhLThjN2QtNzZhNzZhYTJhNzIzIiwidCI6IjU1ZDQ0MWRkLTQ1MzgtNGI1Yi04YjRiLTA4YjM3OTEzYTk5MyJ9"
      },
      {
        titulo: "Beneficios Bolsa Familia",
        url: "https://app.powerbi.com/view?r=eyJrIjoiMDFiNDBjZmQtNjIwYS00NTljLWEyNzAtMmE4ZjdmZDRkYjYwIiwidCI6IjU1ZDQ0MWRkLTQ1MzgtNGI1Yi04YjRiLTA4YjM3OTEzYTk5MyJ9"
      }
    ]
  }

];
