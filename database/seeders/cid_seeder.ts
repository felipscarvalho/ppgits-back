import Cid from '#models/pcmso/cid'
import { BaseSeeder } from '@adonisjs/lucid/seeders'

export default class extends BaseSeeder {
  async run() {
    const cids = await Cid.createMany([
      {
        code: 'A00',
        name: 'Cólera',
      },
      {
        code: 'A01',
        name: 'Febres tifóide e paratifóide',
      },
      {
        code: 'A02',
        name: 'Outras infecções por Salmonella',
      },
      {
        code: 'A03',
        name: 'Shiguelose',
      },
      {
        code: 'A04',
        name: 'Outras infecções intestinais bacterianas',
      },
      {
        code: 'A05',
        name: 'Outras intoxicações alimentares bacterianas, não classificadas em outra parte',
      },
      {
        code: 'A06',
        name: 'Amebíase',
      },
      {
        code: 'A07',
        name: 'Outras doenças intestinais por protozoários',
      },
      {
        code: 'A08',
        name: 'Infecções intestinais virais, outras e as não especificadas',
      },
      {
        code: 'A09',
        name: 'Diarréia e gastroenterite de origem infecciosa presumível',
      },
      {
        code: 'A15',
        name: 'Tuberculose respiratória, com confirmação bacteriológica e histológica',
      },
      {
        code: 'A16',
        name: 'Tuberculose das vias respiratórias, sem confirmação bacteriológica ou histológica',
      },
      {
        code: 'A17',
        name: 'Tuberculose do sistema nervoso',
      },
      {
        code: 'A18',
        name: 'Tuberculose de outros órgãos',
      },
      {
        code: 'A19',
        name: 'Tuberculose miliar',
      },
      {
        code: 'A20',
        name: 'Peste',
      },
      {
        code: 'A21',
        name: 'Tularemia',
      },
      {
        code: 'A22',
        name: 'Carbúnculo',
      },
      {
        code: 'A23',
        name: 'Brucelose',
      },
      {
        code: 'A24',
        name: 'Mormo e melioidose',
      },
      {
        code: 'A25',
        name: 'Febres transmitidas por mordedura de rato',
      },
      {
        code: 'A26',
        name: 'Erisipelóide',
      },
      {
        code: 'A27',
        name: 'Leptospirose',
      },
      {
        code: 'A28',
        name: 'Outras doenças bacterianas zoonóticas não classificadas em outra parte',
      },
      {
        code: 'A30',
        name: 'Hanseníase [doença de Hansen] [lepra]',
      },
      {
        code: 'A31',
        name: 'Infecções devidas a outras micobactérias',
      },
      {
        code: 'A32',
        name: 'Listeriose [listeríase]',
      },
      {
        code: 'A33',
        name: 'Tétano do recém-nascido [neonatal]',
      },
      {
        code: 'A34',
        name: 'Tétano obstétrico',
      },
      {
        code: 'A35',
        name: 'Outros tipos de tétano',
      },
      {
        code: 'A36',
        name: 'Difteria',
      },
      {
        code: 'A37',
        name: 'Coqueluche',
      },
      {
        code: 'A38',
        name: 'Escarlatina',
      },
      {
        code: 'A39',
        name: 'Infecção meningogócica',
      },
      {
        code: 'A40',
        name: 'Septicemia estreptocócica',
      },
      {
        code: 'A41',
        name: 'Outras septicemias',
      },
      {
        code: 'A42',
        name: 'Actinomicose',
      },
      {
        code: 'A43',
        name: 'Nocardiose',
      },
      {
        code: 'A44',
        name: 'Bartonelose',
      },
      {
        code: 'A46',
        name: 'Erisipela',
      },
      {
        code: 'A48',
        name: 'Outras doenças bacterianas não classificadas em outra parte',
      },
      {
        code: 'A49',
        name: 'Infecção bacteriana de localização não especificada',
      },
      {
        code: 'A50',
        name: 'Sífilis congênita',
      },
      {
        code: 'A51',
        name: 'Sífilis precoce',
      },
      {
        code: 'A52',
        name: 'Sífilis tardia',
      },
      {
        code: 'A53',
        name: 'Outras formas e as não especificadas da sífilis',
      },
      {
        code: 'A54',
        name: 'Infecção gonocócica',
      },
      {
        code: 'A55',
        name: 'Linfogranuloma (venéreo) por clamídia',
      },
      {
        code: 'A56',
        name: 'Outras infecções causadas por clamídias transmitidas por via sexual',
      },
      {
        code: 'A57',
        name: 'Cancro mole',
      },
      {
        code: 'A58',
        name: 'Granuloma inguinal',
      },
      {
        code: 'A59',
        name: 'Tricomoníase',
      },
      {
        code: 'A60',
        name: 'Infecções anogenitais pelo vírus do herpes [herpes simples]',
      },
      {
        code: 'A63',
        name: 'Outras doenças de transmissão predominantemente sexual, não classificadas em outra parte',
      },
      {
        code: 'A64',
        name: 'Doenças sexualmente transmitidas, não especificadas',
      },
      {
        code: 'A65',
        name: 'Sífilis não-venérea',
      },
      {
        code: 'A66',
        name: 'Bouba',
      },
      {
        code: 'A67',
        name: 'Pinta [carate]',
      },
      {
        code: 'A68',
        name: 'Febres recorrentes [Borrelioses]',
      },
      {
        code: 'A69',
        name: 'Outras infecções por espiroquetas',
      },
      {
        code: 'A70',
        name: 'Infecções causadas por Clamídia psittaci',
      },
      {
        code: 'A71',
        name: 'Tracoma',
      },
      {
        code: 'A74',
        name: 'Outras doenças causadas por Clamídias',
      },
      {
        code: 'A75',
        name: 'Tifo exantemático',
      },
      {
        code: 'A77',
        name: 'Febre maculosa [rickettsioses transmitidas por carrapatos]',
      },
      {
        code: 'A78',
        name: 'Febre Q',
      },
      {
        code: 'A79',
        name: 'Outras rickettsioses',
      },
      {
        code: 'A80',
        name: 'Poliomielite aguda',
      },
      {
        code: 'A81',
        name: 'Infecções por vírus atípicos do sistema nervoso central',
      },
      {
        code: 'A82',
        name: 'Raiva',
      },
      {
        code: 'A83',
        name: 'Encefalite por vírus transmitidos por mosquitos',
      },
      {
        code: 'A84',
        name: 'Encefalite por vírus transmitido por carrapatos',
      },
      {
        code: 'A85',
        name: 'Outras encefalites virais, não classificadas em outra parte',
      },
      {
        code: 'A86',
        name: 'Encefalite viral, não especificada',
      },
      {
        code: 'A87',
        name: 'Meningite viral',
      },
      {
        code: 'A88',
        name: 'Outras infecções virais do sistema nervoso central não classificadas em outra parte',
      },
      {
        code: 'A89',
        name: 'Infecções virais não especificadas do sistema nervoso central',
      },
      {
        code: 'A90',
        name: 'Dengue [dengue clássico]',
      },
      {
        code: 'A91',
        name: 'Febre hemorrágica devida ao vírus do dengue',
      },
      {
        code: 'A92',
        name: 'Outras febres virais transmitidas por mosquitos',
      },
      {
        code: 'A93',
        name: 'Outras febres por vírus transmitidas por artrópodes não classificadas em outra parte',
      },
      {
        code: 'A94',
        name: 'Febre viral transmitida por artrópodes, não especificada',
      },
      {
        code: 'A95',
        name: 'Febre amarela',
      },
      {
        code: 'A96',
        name: 'Febre hemorrágica por arenavírus',
      },
      {
        code: 'A98',
        name: 'Outras febres hemorrágicas por vírus, não classificadas em outra parte',
      },
      {
        code: 'A99',
        name: 'Febres hemorrágicas virais não especificadas',
      },
      {
        code: 'B00',
        name: 'Infecções pelo vírus do herpes [herpes simples]',
      },
      {
        code: 'B01',
        name: 'Varicela [Catapora]',
      },
      {
        code: 'B02',
        name: 'Herpes zoster [Zona]',
      },
      {
        code: 'B03',
        name: 'Varíola',
      },
      {
        code: 'B04',
        name: 'Varíola dos macacos [Monkeypox]',
      },
      {
        code: 'B05',
        name: 'Sarampo',
      },
      {
        code: 'B06',
        name: 'Rubéola',
      },
      {
        code: 'B07',
        name: 'Verrugas de origem viral',
      },
      {
        code: 'B08',
        name: 'Outras infecções virais caracterizadas por lesões da pele e das membranas mucosas, não classificadas em outra parte',
      },
      {
        code: 'B09',
        name: 'Infecção viral não especificada caracterizada por lesões da pele e membranas mucosas',
      },
      {
        code: 'B15',
        name: 'Hepatite aguda A',
      },
      {
        code: 'B16',
        name: 'Hepatite aguda B',
      },
      {
        code: 'B17',
        name: 'Outras hepatites virais agudas',
      },
      {
        code: 'B18',
        name: 'Hepatite viral crônica',
      },
      {
        code: 'B19',
        name: 'Hepatite viral não especificada',
      },
      {
        code: 'B20',
        name: 'Doença pelo vírus da imunodeficiência humana [HIV], resultando em doenças infecciosas e parasitárias',
      },
      {
        code: 'B21',
        name: 'Doença pelo vírus da imunodeficiência humana [HIV], resultando em neoplasias malignas',
      },
      {
        code: 'B22',
        name: 'Doença pelo vírus da imunodeficiência humana [HIV] resultando em outras doenças especificadas',
      },
      {
        code: 'B23',
        name: 'Doença pelo vírus da imunodeficiência humana [HIV] resultando em outras doenças',
      },
      {
        code: 'B24',
        name: 'Doença pelo vírus da imunodeficiência humana [HIV] não especificada',
      },
      {
        code: 'B25',
        name: 'Doença por citomegalovírus',
      },
      {
        code: 'B26',
        name: 'Caxumba [Parotidite epidêmica]',
      },
      {
        code: 'B27',
        name: 'Mononucleose infecciosa',
      },
      {
        code: 'B30',
        name: 'Conjuntivite viral',
      },
      {
        code: 'B33',
        name: 'Outras doenças por vírus não classificada em outra parte',
      },
      {
        code: 'B34',
        name: 'Doenças por vírus, de localização não especificada',
      },
      {
        code: 'B35',
        name: 'Dermatofitose',
      },
      {
        code: 'B36',
        name: 'Outras micoses superficiais',
      },
      {
        code: 'B37',
        name: 'Candidíase',
      },
      {
        code: 'B38',
        name: 'Coccidioidomicose',
      },
      {
        code: 'B39',
        name: 'Histoplasmose',
      },
      {
        code: 'B40',
        name: 'Blastomicose',
      },
      {
        code: 'B41',
        name: 'Paracoccidioidomicose',
      },
      {
        code: 'B42',
        name: 'Esporotricose',
      },
      {
        code: 'B43',
        name: 'Cromomicose e abscesso feomicótico',
      },
      {
        code: 'B44',
        name: 'Aspergilose',
      },
      {
        code: 'B45',
        name: 'Criptococose',
      },
      {
        code: 'B46',
        name: 'Zigomicose',
      },
      {
        code: 'B47',
        name: 'Micetoma',
      },
      {
        code: 'B48',
        name: 'Outras micoses, não classificadas em outra parte',
      },
      {
        code: 'B49',
        name: 'Micose não especificada',
      },
      {
        code: 'B50',
        name: 'Malária por Plasmodium falciparum',
      },
      {
        code: 'B51',
        name: 'Malária por Plasmodium vivax',
      },
      {
        code: 'B52',
        name: 'Malária por Plasmodium malariae',
      },
      {
        code: 'B53',
        name: 'Outras formas de malária confirmadas por exames parasitológicos',
      },
      {
        code: 'B54',
        name: 'Malária não especificada',
      },
      {
        code: 'B55',
        name: 'Leishmaniose',
      },
      {
        code: 'B56',
        name: 'Tripanossomíase africana',
      },
      {
        code: 'B57',
        name: 'Doença de Chagas',
      },
      {
        code: 'B58',
        name: 'Toxoplasmose',
      },
      {
        code: 'B59',
        name: 'Pneumocistose',
      },
      {
        code: 'B60',
        name: 'Outras doenças devidas a protozoários, não classificadas em outra parte',
      },
      {
        code: 'B64',
        name: 'Doença não especificada devida a protozoários',
      },
      {
        code: 'B65',
        name: 'Esquistossomose [bilharziose] [Schistosomíase]',
      },
      {
        code: 'B66',
        name: 'Outras infestações por trematódeos',
      },
      {
        code: 'B67',
        name: 'Equinococose',
      },
      {
        code: 'B68',
        name: 'Infestação por Taenia',
      },
      {
        code: 'B69',
        name: 'Cisticercose',
      },
      {
        code: 'B70',
        name: 'Difilobotríase e esparganose',
      },
      {
        code: 'B71',
        name: 'Outras infestações por cestóides',
      },
      {
        code: 'B72',
        name: 'Dracontíase',
      },
      {
        code: 'B73',
        name: 'Oncocercose',
      },
      {
        code: 'B74',
        name: 'Filariose',
      },
      {
        code: 'B75',
        name: 'Triquinose',
      },
      {
        code: 'B76',
        name: 'Ancilostomíase',
      },
      {
        code: 'B77',
        name: 'Ascaridíase',
      },
      {
        code: 'B78',
        name: 'Estrongiloidíase',
      },
      {
        code: 'B79',
        name: 'Tricuríase',
      },
      {
        code: 'B80',
        name: 'Oxiuríase',
      },
      {
        code: 'B81',
        name: 'Outras helmintíases intestinais, não classificadas em outra parte',
      },
      {
        code: 'B82',
        name: 'Parasitose intestinal não especificada',
      },
      {
        code: 'B83',
        name: 'Outras helmintíases',
      },
      {
        code: 'B85',
        name: 'Pediculose e ftiríase',
      },
      {
        code: 'B86',
        name: 'Escabiose [sarna]',
      },
      {
        code: 'B87',
        name: 'Miíase',
      },
      {
        code: 'B88',
        name: 'Outras infestações',
      },
      {
        code: 'B89',
        name: 'Doença parasitária não especificada',
      },
      {
        code: 'B90',
        name: 'Seqüelas de tuberculose',
      },
      {
        code: 'B91',
        name: 'Seqüelas de poliomielite',
      },
      {
        code: 'B92',
        name: 'Seqüelas de hanseníase [lepra]',
      },
      {
        code: 'B94',
        name: 'Seqüelas de outras doenças infecciosas e parasitárias e das não especificadas',
      },
      {
        code: 'B95',
        name: 'Estreptococos e estafilococos como causa de doenças classificadas em outros capítulos',
      },
      {
        code: 'B96',
        name: 'Outros agentes bacterianos, como causa de doenças classificadas em outros capítulos',
      },
      {
        code: 'B97',
        name: 'Vírus como causa de doenças classificadas em outros capítulos',
      },
      {
        code: 'B99',
        name: 'Doenças infecciosas, outras e as não especificadas',
      },
      {
        code: 'C00',
        name: 'Neoplasia maligna do lábio',
      },
      {
        code: 'C01',
        name: 'Neoplasia maligna da base da língua',
      },
      {
        code: 'C02',
        name: 'Neoplasia maligna de outras partes e de partes não especificadas da língua',
      },
      {
        code: 'C03',
        name: 'Neoplasia maligna da gengiva',
      },
      {
        code: 'C04',
        name: 'Neoplasia maligna do assoalho da boca',
      },
      {
        code: 'C05',
        name: 'Neoplasia maligna do palato',
      },
      {
        code: 'C06',
        name: 'Neoplasia maligna de outras partes e de partes não especificadas da boca',
      },
      {
        code: 'C07',
        name: 'Neoplasia maligna da glândula parótida',
      },
      {
        code: 'C08',
        name: 'Neoplasia maligna de outras glândulas salivares maiores e as não especificadas',
      },
      {
        code: 'C09',
        name: 'Neoplasia maligna da amígdala',
      },
      {
        code: 'C10',
        name: 'Neoplasia maligna da orofaringe',
      },
      {
        code: 'C11',
        name: 'Neoplasia maligna da nasofaringe',
      },
      {
        code: 'C12',
        name: 'Neoplasia maligna do seio piriforme',
      },
      {
        code: 'C13',
        name: 'Neoplasia maligna da hipofaringe',
      },
      {
        code: 'C14',
        name: 'Neoplasia maligna de outras localizações e de localizações mal definida, do lábio, cavidade oral e faringe',
      },
      {
        code: 'C15',
        name: 'Neoplasia maligna do esôfago',
      },
      {
        code: 'C16',
        name: 'Neoplasia maligna do estômago',
      },
      {
        code: 'C17',
        name: 'Neoplasia maligna do intestino delgado',
      },
      {
        code: 'C18',
        name: 'Neoplasia maligna do cólon',
      },
      {
        code: 'C19',
        name: 'Neoplasia maligna da junção retossigmóide',
      },
      {
        code: 'C20',
        name: 'Neoplasia maligna do reto',
      },
      {
        code: 'C21',
        name: 'Neoplasia maligna do ânus e do canal anal',
      },
      {
        code: 'C22',
        name: 'Neoplasia maligna do fígado e das vias biliares intra-hepáticas',
      },
      {
        code: 'C23',
        name: 'Neoplasia maligna da vesícula biliar',
      },
      {
        code: 'C24',
        name: 'Neoplasia maligna de outras partes, e de partes não especificadas das vias biliares',
      },
      {
        code: 'C25',
        name: 'Neoplasia maligna do pâncreas',
      },
      {
        code: 'C26',
        name: 'Neoplasia maligna de outros órgãos digestivos e de localizações mal definidas no aparelho digestivo',
      },
      {
        code: 'C30',
        name: 'Neoplasia maligna da cavidade nasal e do ouvido médio',
      },
      {
        code: 'C31',
        name: 'Neoplasia maligna dos seios da face',
      },
      {
        code: 'C32',
        name: 'Neoplasia maligna da laringe',
      },
      {
        code: 'C33',
        name: 'Neoplasia maligna da traquéia',
      },
      {
        code: 'C34',
        name: 'Neoplasia maligna dos brônquios e dos pulmões',
      },
      {
        code: 'C37',
        name: 'Neoplasia maligna do timo',
      },
      {
        code: 'C38',
        name: 'Neoplasia maligna do coração, mediastino e pleura',
      },
      {
        code: 'C39',
        name: 'Neoplasia maligna de outras localizações e de localizações mal definidas do aparelho respiratório e dos órgãos intratorácicos',
      },
      {
        code: 'C40',
        name: 'Neoplasia maligna dos ossos e cartilagens articulares dos membros',
      },
      {
        code: 'C41',
        name: 'Neoplasia maligna dos ossos e das cartilagens articulares de outras localizações e de localizações não especificadas',
      },
      {
        code: 'C43',
        name: 'Melanoma maligno da pele',
      },
      {
        code: 'C44',
        name: 'Outras neoplasias malignas da pele',
      },
      {
        code: 'C45',
        name: 'Mesotelioma',
      },
      {
        code: 'C46',
        name: 'Sarcoma de Kaposi',
      },
      {
        code: 'C47',
        name: 'Neoplasia maligna dos nervos periféricos e do sistema nervoso autônomo',
      },
      {
        code: 'C48',
        name: 'Neoplasia maligna dos tecidos moles do retroperitônio e do peritônio',
      },
      {
        code: 'C49',
        name: 'Neoplasia maligna do tecido conjuntivo e de outros tecidos moles',
      },
      {
        code: 'C50',
        name: 'Neoplasia maligna da mama',
      },
      {
        code: 'C51',
        name: 'Neoplasia maligna da vulva',
      },
      {
        code: 'C52',
        name: 'Neoplasia maligna da vagina',
      },
      {
        code: 'C53',
        name: 'Neoplasia maligna do colo do útero',
      },
      {
        code: 'C54',
        name: 'Neoplasia maligna do corpo do útero',
      },
      {
        code: 'C55',
        name: 'Neoplasia maligna do útero, porção não especificada',
      },
      {
        code: 'C56',
        name: 'Neoplasia maligna do ovário',
      },
      {
        code: 'C57',
        name: 'Neoplasia maligna de outros órgãos genitais femininos e dos não especificados',
      },
      {
        code: 'C58',
        name: 'Neoplasia maligna da placenta',
      },
      {
        code: 'C60',
        name: 'Neoplasia maligna do pênis',
      },
      {
        code: 'C61',
        name: 'Neoplasia maligna da próstata',
      },
      {
        code: 'C62',
        name: 'Neoplasia maligna dos testículos',
      },
      {
        code: 'C63',
        name: 'Neoplasia maligna de outros órgãos genitais masculinos e dos não especificados',
      },
      {
        code: 'C64',
        name: 'Neoplasia maligna do rim, exceto pelve renal',
      },
      {
        code: 'C65',
        name: 'Neoplasia maligna da pelve renal',
      },
      {
        code: 'C66',
        name: 'Neoplasia maligna dos ureteres',
      },
      {
        code: 'C67',
        name: 'Neoplasia maligna da bexiga',
      },
      {
        code: 'C68',
        name: 'Neoplasia maligna de outros órgãos urinários e dos não especificados',
      },
      {
        code: 'C69',
        name: 'Neoplasia maligna do olho e anexos',
      },
      {
        code: 'C70',
        name: 'Neoplasia maligna das meninges',
      },
      {
        code: 'C71',
        name: 'Neoplasia maligna do encéfalo',
      },
      {
        code: 'C72',
        name: 'Neoplasia maligna da medula espinhal, dos nervos cranianos e de outras partes do sistema nervoso central',
      },
      {
        code: 'C73',
        name: 'Neoplasia maligna da glândula tireóide',
      },
      {
        code: 'C74',
        name: 'Neoplasia maligna da glândula supra-renal [Glândula adrenal]',
      },
      {
        code: 'C75',
        name: 'Neoplasia maligna de outras glândulas endócrinas e de estruturas relacionadas',
      },
      {
        code: 'C76',
        name: 'Neoplasia maligna de outras localizações e de localizações mal definidas',
      },
      {
        code: 'C77',
        name: 'Neoplasia maligna secundária e não especificada dos gânglios linfáticos',
      },
      {
        code: 'C78',
        name: 'Neoplasia maligna secundária dos órgãos respiratórios e digestivos',
      },
      {
        code: 'C79',
        name: 'Neoplasia maligna secundária de outras localizações',
      },
      {
        code: 'C80',
        name: 'Neoplasia maligna, sem especificação de localização',
      },
      {
        code: 'C81',
        name: 'Doença de Hodgkin',
      },
      {
        code: 'C82',
        name: 'Linfoma não-Hodgkin, folicular (nodular)',
      },
      {
        code: 'C83',
        name: 'Linfoma não-Hodgkin difuso',
      },
      {
        code: 'C84',
        name: 'Linfomas de células T cutâneas e periféricas',
      },
      {
        code: 'C85',
        name: 'Linfoma não-Hodgkin de outros tipos e de tipo não especificado',
      },
      {
        code: 'C88',
        name: 'Doenças imunoproliferativas malignas',
      },
      {
        code: 'C90',
        name: 'Mieloma múltiplo e neoplasias malignas de plasmócitos',
      },
      {
        code: 'C91',
        name: 'Leucemia linfóide',
      },
      {
        code: 'C92',
        name: 'Leucemia mielóide',
      },
      {
        code: 'C93',
        name: 'Leucemia monocítica',
      },
      {
        code: 'C94',
        name: 'Outras leucemias de células de tipo especificado',
      },
      {
        code: 'C95',
        name: 'Leucemia de tipo celular não especificado',
      },
      {
        code: 'C96',
        name: 'Outras neoplasias malignas e as não especificadas dos tecidos linfático, hematopoético e tecidos correlatos',
      },
      {
        code: 'C97',
        name: 'Neoplasias malignas de localizações múltiplas independentes (primárias)',
      },
      {
        code: 'D00',
        name: 'Carcinoma in situ da cavidade oral, do esôfago e do estômago',
      },
      {
        code: 'D01',
        name: 'Carcinoma in situ de outros órgãos digestivos',
      },
      {
        code: 'D02',
        name: 'Carcinoma in situ do ouvido médio e do aparelho respiratório',
      },
      {
        code: 'D03',
        name: 'Melanoma in situ',
      },
      {
        code: 'D04',
        name: 'Carcinoma in situ da pele',
      },
      {
        code: 'D05',
        name: 'Carcinoma in situ da mama',
      },
      {
        code: 'D06',
        name: 'Carcinoma in situ do colo do útero (cérvix)',
      },
      {
        code: 'D07',
        name: 'Carcinoma in situ de outros órgãos genitais e dos não especificados',
      },
      {
        code: 'D09',
        name: 'Carcinoma in situ de outras localizações e das não especificadas',
      },
      {
        code: 'D10',
        name: 'Neoplasia benigna da boca e da faringe',
      },
      {
        code: 'D11',
        name: 'Neoplasia benigna de glândulas salivares maiores',
      },
      {
        code: 'D12',
        name: 'Neoplasia benigna do cólon, reto, canal anal e ânus',
      },
      {
        code: 'D13',
        name: 'Neoplasia benigna de outras partes e de partes mal definidas do aparelho digestivo',
      },
      {
        code: 'D14',
        name: 'Neoplasia benigna do ouvido médio e do aparelho respiratório',
      },
      {
        code: 'D15',
        name: 'Neoplasia benigna de outros órgãos intratorácicos e dos não especificados',
      },
      {
        code: 'D16',
        name: 'Neoplasia benigna de osso e de cartilagem articular',
      },
      {
        code: 'D17',
        name: 'Neoplasia lipomatosa benigna',
      },
      {
        code: 'D18',
        name: 'Hemangioma e linfangioma de qualquer localização',
      },
      {
        code: 'D19',
        name: 'Neoplasia benigna de tecido mesotelial',
      },
      {
        code: 'D20',
        name: 'Neoplasia benigna de tecido mole do retroperitônio e do peritônio',
      },
      {
        code: 'D21',
        name: 'Outras neoplasias benignas do tecido conjuntivo e de outros tecidos moles',
      },
      {
        code: 'D22',
        name: 'Nevos melanocíticos',
      },
      {
        code: 'D23',
        name: 'Outras neoplasias benignas da pele',
      },
      {
        code: 'D24',
        name: 'Neoplasia benigna da mama',
      },
      {
        code: 'D25',
        name: 'Leiomioma do útero',
      },
      {
        code: 'D26',
        name: 'Outras neoplasias benignas do útero',
      },
      {
        code: 'D27',
        name: 'Neoplasia benigna do ovário',
      },
      {
        code: 'D28',
        name: 'Neoplasia benigna de outros órgãos genitais femininos e de órgãos não especificados',
      },
      {
        code: 'D29',
        name: 'Neoplasia benigna dos órgãos genitais masculinos',
      },
      {
        code: 'D30',
        name: 'Neoplasia benigna dos órgãos urinários',
      },
      {
        code: 'D31',
        name: 'Neoplasia benigna do olho e anexos',
      },
      {
        code: 'D32',
        name: 'Neoplasia benigna das meninges',
      },
      {
        code: 'D33',
        name: 'Neoplasia benigna do encéfalo e de outras partes do sistema nervoso central',
      },
      {
        code: 'D34',
        name: 'Neoplasia benigna da glândula tireóide',
      },
      {
        code: 'D35',
        name: 'Neoplasia benigna de outras glândulas endócrinas e das não especificadas',
      },
      {
        code: 'D36',
        name: 'Neoplasia benigna de outras localizações e de localizações não especificadas',
      },
      {
        code: 'D37',
        name: 'Neoplasia de comportamento incerto ou desconhecido da cavidade oral e dos órgãos digestivos',
      },
      {
        code: 'D38',
        name: 'Neoplasia de comportamento incerto ou desconhecido do ouvido médio e dos órgãos respiratórios e intratorácicos',
      },
      {
        code: 'D39',
        name: 'Neoplasia de comportamento incerto ou desconhecido dos órgãos genitais femininos',
      },
      {
        code: 'D40',
        name: 'Neoplasia de comportamento incerto ou desconhecido dos órgãos genitais masculinos',
      },
      {
        code: 'D41',
        name: 'Neoplasia de comportamento incerto ou desconhecido dos órgãos urinários',
      },
      {
        code: 'D42',
        name: 'Neoplasia de comportamento incerto ou desconhecido das meninges',
      },
      {
        code: 'D43',
        name: 'Neoplasia de comportamento incerto ou desconhecido do encéfalo e do sistema nervoso central',
      },
      {
        code: 'D44',
        name: 'Neoplasia de comportamento incerto ou desconhecido das glândulas endócrinas',
      },
      {
        code: 'D45',
        name: 'Policitemia vera',
      },
      {
        code: 'D46',
        name: 'Síndromes mielodisplásicas',
      },
      {
        code: 'D47',
        name: 'Outras neoplasias de comportamento incerto ou desconhecido dos tecidos linfático, hematopoético e tecidos correlatos',
      },
      {
        code: 'D48',
        name: 'Neoplasia de comportamento incerto ou desconhecido de outras localizações e de localizações não especificadas',
      },
      {
        code: 'D50',
        name: 'Anemia por deficiência de ferro',
      },
      {
        code: 'D51',
        name: 'Anemia por deficiência de vitamina B12',
      },
      {
        code: 'D52',
        name: 'Anemia por deficiência de folato',
      },
      {
        code: 'D53',
        name: 'Outras anemias nutricionais',
      },
      {
        code: 'D55',
        name: 'Anemia devida a transtornos enzimáticos',
      },
      {
        code: 'D56',
        name: 'Talassemia',
      },
      {
        code: 'D57',
        name: 'Transtornos falciformes',
      },
      {
        code: 'D58',
        name: 'Outras anemias hemolíticas hereditárias',
      },
      {
        code: 'D59',
        name: 'Anemia hemolítica adquirida',
      },
      {
        code: 'D60',
        name: 'Aplasia pura da série vermelha, adquirida [eritroblastopenia]',
      },
      {
        code: 'D61',
        name: 'Outras anemias aplásticas',
      },
      {
        code: 'D62',
        name: 'Anemia aguda pós-hemorrágica',
      },
      {
        code: 'D63',
        name: 'Anemia em doenças crônicas classificadas em outra parte',
      },
      {
        code: 'D64',
        name: 'Outras anemias',
      },
      {
        code: 'D65',
        name: 'Coagulação intravascular disseminada [síndrome de desfibrinação]',
      },
      {
        code: 'D66',
        name: 'Deficiência hereditária do fator VIII',
      },
      {
        code: 'D67',
        name: 'Deficiência hereditária do fator IX',
      },
      {
        code: 'D68',
        name: 'Outros defeitos da coagulação',
      },
      {
        code: 'D69',
        name: 'Púrpura e outras afecções hemorrágicas',
      },
      {
        code: 'D70',
        name: 'Agranulocitose',
      },
      {
        code: 'D71',
        name: 'Transtornos funcionais dos neutrófilos polimorfonucleares',
      },
      {
        code: 'D72',
        name: 'Outros transtornos dos glóbulos brancos',
      },
      {
        code: 'D73',
        name: 'Doenças do baço',
      },
      {
        code: 'D74',
        name: 'Metemoglobinemia',
      },
      {
        code: 'D75',
        name: 'Outras doenças do sangue e dos órgãos hematopoéticos',
      },
      {
        code: 'D76',
        name: 'Algumas doenças que envolvem o tecido linforreticular e o sistema reticulohistiocítico',
      },
      {
        code: 'D77',
        name: 'Outros transtornos do sangue e dos órgãos hematopoéticos em doenças classificadas em outra parte',
      },
      {
        code: 'D80',
        name: 'Imunodeficiência com predominância de defeitos de anticorpos',
      },
      {
        code: 'D81',
        name: 'Deficiências imunitárias combinadas',
      },
      {
        code: 'D82',
        name: 'Imunodeficiência associada com outros defeitos major',
      },
      {
        code: 'D83',
        name: 'Imunodeficiência comum variável',
      },
      {
        code: 'D84',
        name: 'Outras imunodeficiências',
      },
      {
        code: 'D86',
        name: 'Sarcoidose',
      },
      {
        code: 'D89',
        name: 'Outros transtornos que comprometem o mecanismo imunitário não classificados em outra parte',
      },
      {
        code: 'E00',
        name: 'Síndrome de deficiência congênita de iodo',
      },
      {
        code: 'E01',
        name: 'Transtornos tireoidianos e afecções associadas, relacionados à deficiência de iodo',
      },
      {
        code: 'E02',
        name: 'Hipotireoidismo subclínico por deficiência de iodo',
      },
      {
        code: 'E03',
        name: 'Outros hipotireoidismos',
      },
      {
        code: 'E04',
        name: 'Outros bócios não-tóxicos',
      },
      {
        code: 'E05',
        name: 'Tireotoxicose [hipertireoidismo]',
      },
      {
        code: 'E06',
        name: 'Tireoidite',
      },
      {
        code: 'E07',
        name: 'Outros transtornos da tireóide',
      },
      {
        code: 'E10',
        name: 'Diabetes mellitus insulino-dependente',
      },
      {
        code: 'E11',
        name: 'Diabetes mellitus não-insulino-dependente',
      },
      {
        code: 'E12',
        name: 'Diabetes mellitus relacionado com a desnutrição',
      },
      {
        code: 'E13',
        name: 'Outros tipos especificados de diabetes mellitus',
      },
      {
        code: 'E14',
        name: 'Diabetes mellitus não especificado',
      },
      {
        code: 'E15',
        name: 'Coma hipoglicêmico não-diabético',
      },
      {
        code: 'E16',
        name: 'Outros transtornos da secreção pancreática interna',
      },
      {
        code: 'E20',
        name: 'Hipoparatireoidismo',
      },
      {
        code: 'E21',
        name: 'Hiperparatireoidismo e outros transtornos da glândula paratireóide',
      },
      {
        code: 'E22',
        name: 'Hiperfunção da hipófise',
      },
      {
        code: 'E23',
        name: 'Hipofunção e outros transtornos da hipófise',
      },
      {
        code: 'E24',
        name: 'Síndrome de Cushing',
      },
      {
        code: 'E25',
        name: 'Transtornos adrenogenitais',
      },
      {
        code: 'E26',
        name: 'Hiperaldosteronismo',
      },
      {
        code: 'E27',
        name: 'Outros transtornos da glândula supra-renal',
      },
      {
        code: 'E28',
        name: 'Disfunção ovariana',
      },
      {
        code: 'E29',
        name: 'Disfunção testicular',
      },
      {
        code: 'E30',
        name: 'Transtornos da puberdade não classificados em outra parte',
      },
      {
        code: 'E31',
        name: 'Disfunção poliglandular',
      },
      {
        code: 'E32',
        name: 'Doenças do timo',
      },
      {
        code: 'E34',
        name: 'Outros transtornos endócrinos',
      },
      {
        code: 'E35',
        name: 'Transtornos das glândulas endócrinas em doenças classificadas em outra parte',
      },
      {
        code: 'E40',
        name: 'Kwashiorkor',
      },
      {
        code: 'E41',
        name: 'Marasmo nutricional',
      },
      {
        code: 'E42',
        name: 'Kwashiorkor marasmático',
      },
      {
        code: 'E43',
        name: 'Desnutrição protéico-calórica grave não especificada',
      },
      {
        code: 'E44',
        name: 'Desnutrição protéico-calórica de graus moderado e leve',
      },
      {
        code: 'E45',
        name: 'Atraso do desenvolvimento devido à desnutrição protéico-calórica',
      },
      {
        code: 'E46',
        name: 'Desnutrição protéico-calórica não especificada',
      },
      {
        code: 'E50',
        name: 'Deficiência de vitamina A',
      },
      {
        code: 'E51',
        name: 'Deficiência de tiamina',
      },
      {
        code: 'E52',
        name: 'Deficiência de niacina [pelagra]',
      },
      {
        code: 'E53',
        name: 'Deficiência de outras vitaminas do grupo B',
      },
      {
        code: 'E54',
        name: 'Deficiência de ácido ascórbico',
      },
      {
        code: 'E55',
        name: 'Deficiência de vitamina D',
      },
      {
        code: 'E56',
        name: 'Outras deficiências vitamínicas',
      },
      {
        code: 'E58',
        name: 'Deficiência de cálcio da dieta',
      },
      {
        code: 'E59',
        name: 'Deficiência de selênio da dieta',
      },
      {
        code: 'E60',
        name: 'Deficiência de zinco da dieta',
      },
      {
        code: 'E61',
        name: 'Deficiência de outros elementos nutrientes',
      },
      {
        code: 'E63',
        name: 'Outras deficiências nutricionais',
      },
      {
        code: 'E64',
        name: 'Seqüelas de desnutrição e de outras deficiências nutricionais',
      },
      {
        code: 'E65',
        name: 'Adiposidade localizada',
      },
      {
        code: 'E66',
        name: 'Obesidade',
      },
      {
        code: 'E67',
        name: 'Outras formas de hiperalimentação',
      },
      {
        code: 'E68',
        name: 'Seqüelas de hiperalimentação',
      },
      {
        code: 'E70',
        name: 'Distúrbios do metabolismo de aminoácidos aromáticos',
      },
      {
        code: 'E71',
        name: 'Distúrbios do metabolismo de aminoácidos de cadeia ramificada e do metabolismo dos ácidos graxos',
      },
      {
        code: 'E72',
        name: 'Outros distúrbios do metabolismo de aminoácidos',
      },
      {
        code: 'E73',
        name: 'Intolerância à lactose',
      },
      {
        code: 'E74',
        name: 'Outros distúrbios do metabolismo de carboidratos',
      },
      {
        code: 'E75',
        name: 'Distúrbios do metabolismo de esfingolípides e outros distúrbios de depósito de lípides',
      },
      {
        code: 'E76',
        name: 'Distúrbios do metabolismo do glicosaminoglicano',
      },
      {
        code: 'E77',
        name: 'Distúrbios do metabolismo de glicoproteínas',
      },
      {
        code: 'E78',
        name: 'Distúrbios do metabolismo de lipoproteínas e outras lipidemias',
      },
      {
        code: 'E79',
        name: 'Distúrbios do metabolismo de purina e pirimidina',
      },
      {
        code: 'E80',
        name: 'Distúrbios do metabolismo da porfirina e da bilirrubina',
      },
      {
        code: 'E83',
        name: 'Distúrbios do metabolismo de minerais',
      },
      {
        code: 'E84',
        name: 'Fibrose cística',
      },
      {
        code: 'E85',
        name: 'Amiloidose',
      },
      {
        code: 'E86',
        name: 'Depleção de volume',
      },
      {
        code: 'E87',
        name: 'Outros transtornos do equilíbrio hidroeletrolítico e ácido-básico',
      },
      {
        code: 'E88',
        name: 'Outros distúrbios metabólicos',
      },
      {
        code: 'E89',
        name: 'Transtornos endócrinos e metabólicos pós-procedimentos, não classificados em outra parte',
      },
      {
        code: 'E90',
        name: 'Transtornos nutricionais e metabólicos em doenças classificadas em outra parte',
      },
      {
        code: 'F00',
        name: 'Demência na doença de Alzheimer',
      },
      {
        code: 'F01',
        name: 'Demência vascular',
      },
      {
        code: 'F02',
        name: 'Demência em outras doenças classificadas em outra parte',
      },
      {
        code: 'F03',
        name: 'Demência não especificada',
      },
      {
        code: 'F04',
        name: 'Síndrome amnésica orgânica não induzida pelo álcool ou por outras substâncias psicoativas',
      },
      {
        code: 'F05',
        name: 'Delirium não induzido pelo álcool ou por outras substâncias psicoativas',
      },
      {
        code: 'F06',
        name: 'Outros transtornos mentais devidos a lesão e disfunção cerebral e a doença física',
      },
      {
        code: 'F07',
        name: 'Transtornos de personalidade e do comportamento devidos a doença, a lesão e a disfunção cerebral',
      },
      {
        code: 'F09',
        name: 'Transtorno mental orgânico ou sintomático não especificado',
      },
      {
        code: 'F10',
        name: 'Transtornos mentais e comportamentais devidos ao uso de álcool',
      },
      {
        code: 'F11',
        name: 'Transtornos mentais e comportamentais devidos ao uso de opiáceos',
      },
      {
        code: 'F12',
        name: 'Transtornos mentais e comportamentais devidos ao uso de canabinóides',
      },
      {
        code: 'F13',
        name: 'Transtornos mentais e comportamentais devidos ao uso de sedativos e hipnóticos',
      },
      {
        code: 'F14',
        name: 'Transtornos mentais e comportamentais devidos ao uso da cocaína',
      },
      {
        code: 'F15',
        name: 'Transtornos mentais e comportamentais devidos ao uso de outros estimulantes, inclusive a cafeína',
      },
      {
        code: 'F16',
        name: 'Transtornos mentais e comportamentais devidos ao uso de alucinógenos',
      },
      {
        code: 'F17',
        name: 'Transtornos mentais e comportamentais devidos ao uso de fumo',
      },
      {
        code: 'F18',
        name: 'Transtornos mentais e comportamentais devidos ao uso de solventes voláteis',
      },
      {
        code: 'F19',
        name: 'Transtornos mentais e comportamentais devidos ao uso de múltiplas drogas e ao uso de outras substâncias psicoativas',
      },
      {
        code: 'F20',
        name: 'Esquizofrenia',
      },
      {
        code: 'F21',
        name: 'Transtorno esquizotípico',
      },
      {
        code: 'F22',
        name: 'Transtornos delirantes persistentes',
      },
      {
        code: 'F23',
        name: 'Transtornos psicóticos agudos e transitórios',
      },
      {
        code: 'F24',
        name: 'Transtorno delirante induzido',
      },
      {
        code: 'F25',
        name: 'Transtornos esquizoafetivos',
      },
      {
        code: 'F28',
        name: 'Outros transtornos psicóticos não-orgânicos',
      },
      {
        code: 'F29',
        name: 'Psicose não-orgânica não especificada',
      },
      {
        code: 'F30',
        name: 'Episódio maníaco',
      },
      {
        code: 'F31',
        name: 'Transtorno afetivo bipolar',
      },
      {
        code: 'F32',
        name: 'Episódios depressivos',
      },
      {
        code: 'F33',
        name: 'Transtorno depressivo recorrente',
      },
      {
        code: 'F34',
        name: 'Transtornos de humor [afetivos] persistentes',
      },
      {
        code: 'F38',
        name: 'Outros transtornos do humor [afetivos]',
      },
      {
        code: 'F39',
        name: 'Transtorno do humor [afetivo] não especificado',
      },
      {
        code: 'F40',
        name: 'Transtornos fóbico-ansiosos',
      },
      {
        code: 'F41',
        name: 'Outros transtornos ansiosos',
      },
      {
        code: 'F42',
        name: 'Transtorno obsessivo-compulsivo',
      },
      {
        code: 'F43',
        name: 'Reações ao stress grave e transtornos de adaptação',
      },
      {
        code: 'F44',
        name: 'Transtornos dissociativos [de conversão]',
      },
      {
        code: 'F45',
        name: 'Transtornos somatoformes',
      },
      {
        code: 'F48',
        name: 'Outros transtornos neuróticos',
      },
      {
        code: 'F50',
        name: 'Transtornos da alimentação',
      },
      {
        code: 'F51',
        name: 'Transtornos não-orgânicos do sono devidos a fatores emocionais',
      },
      {
        code: 'F52',
        name: 'Disfunção sexual, não causada por transtorno ou doença orgânica',
      },
      {
        code: 'F53',
        name: 'Transtornos mentais e comportamentais associados ao puerpério, não classificados em outra parte',
      },
      {
        code: 'F54',
        name: 'Fatores psicológicos ou comportamentais associados a doença ou a transtornos classificados em outra parte',
      },
      {
        code: 'F55',
        name: 'Abuso de substâncias que não produzem dependência',
      },
      {
        code: 'F59',
        name: 'Síndromes comportamentais associados a transtornos das funções fisiológicas e a fatores físicos, não especificadas',
      },
      {
        code: 'F60',
        name: 'Transtornos específicos da personalidade',
      },
      {
        code: 'F61',
        name: 'Transtornos mistos da personalidade e outros transtornos da personalidade',
      },
      {
        code: 'F62',
        name: 'Modificações duradouras da personalidade não atribuíveis a lesão ou doença cerebral',
      },
      {
        code: 'F63',
        name: 'Transtornos dos hábitos e dos impulsos',
      },
      {
        code: 'F64',
        name: 'Transtornos da identidade sexual',
      },
      {
        code: 'F65',
        name: 'Transtornos da preferência sexual',
      },
      {
        code: 'F66',
        name: 'Transtornos psicológicos e comportamentais associados ao desenvolvimento sexual e à sua orientação',
      },
      {
        code: 'F68',
        name: 'Outros transtornos da personalidade e do comportamento do adulto',
      },
      {
        code: 'F69',
        name: 'Transtorno da personalidade e do comportamento do adulto, não especificado',
      },
      {
        code: 'F70',
        name: 'Retardo mental leve',
      },
      {
        code: 'F71',
        name: 'Retardo mental moderado',
      },
      {
        code: 'F72',
        name: 'Retardo mental grave',
      },
      {
        code: 'F73',
        name: 'Retardo mental profundo',
      },
      {
        code: 'F78',
        name: 'Outro retardo mental',
      },
      {
        code: 'F79',
        name: 'Retardo mental não especificado',
      },
      {
        code: 'F80',
        name: 'Transtornos específicos do desenvolvimento da fala e da linguagem',
      },
      {
        code: 'F81',
        name: 'Transtornos específicos do desenvolvimento das habilidades escolares',
      },
      {
        code: 'F82',
        name: 'Transtorno específico do desenvolvimento motor',
      },
      {
        code: 'F83',
        name: 'Transtornos específicos misto do desenvolvimento',
      },
      {
        code: 'F84',
        name: 'Transtornos globais do desenvolvimento',
      },
      {
        code: 'F88',
        name: 'Outros transtornos do desenvolvimento psicológico',
      },
      {
        code: 'F89',
        name: 'Transtorno do desenvolvimento psicológico não especificado',
      },
      {
        code: 'F90',
        name: 'Transtornos hipercinéticos',
      },
      {
        code: 'F91',
        name: 'Distúrbios de conduta',
      },
      {
        code: 'F92',
        name: 'Transtornos mistos de conduta e das emoções',
      },
      {
        code: 'F93',
        name: 'Transtornos emocionais com início especificamente na infância',
      },
      {
        code: 'F94',
        name: 'Transtornos do funcionamento social com início especificamente durante a infância ou a adolescência',
      },
      {
        code: 'F95',
        name: 'Tiques',
      },
      {
        code: 'F98',
        name: 'Outros transtornos comportamentais e emocionais com início habitualmente durante a infância ou a adolescência',
      },
      {
        code: 'F99',
        name: 'Transtorno mental não especificado em outra parte',
      },
      {
        code: 'G00',
        name: 'Meningite bacteriana não classificada em outra parte',
      },
      {
        code: 'G01',
        name: 'Meningite em doenças bacterianas classificadas em outra parte',
      },
      {
        code: 'G02',
        name: 'Meningite em outras doenças infecciosas e parasitárias classificadas em outra parte',
      },
      {
        code: 'G03',
        name: 'Meningite devida a outras causas e a causas não especificadas',
      },
      {
        code: 'G04',
        name: 'Encefalite, mielite e encefalomielite',
      },
      {
        code: 'G05',
        name: 'Encefalite, mielite e encefalomielite em doenças classificadas em outra parte',
      },
      {
        code: 'G06',
        name: 'Abscesso e granuloma intracranianos e intra-raquidianos',
      },
      {
        code: 'G07',
        name: 'Abscesso e granuloma intracranianos e intraspinais em doenças classificadas em outra parte',
      },
      {
        code: 'G08',
        name: 'Flebite e tromboflebite intracranianas e intra-raquidianas',
      },
      {
        code: 'G09',
        name: 'Seqüelas de doenças inflamatórias do sistema nervoso central',
      },
      {
        code: 'G10',
        name: 'Doença de Huntington',
      },
      {
        code: 'G11',
        name: 'Ataxia hereditária',
      },
      {
        code: 'G12',
        name: 'Atrofia muscular espinal e síndromes correlatas',
      },
      {
        code: 'G13',
        name: 'Atrofias sistêmicas que afetam principalmente o sistema nervoso central em doenças classificadas em outra parte',
      },
      {
        code: 'G20',
        name: 'Doença de Parkinson',
      },
      {
        code: 'G21',
        name: 'Parkinsonismo secundário',
      },
      {
        code: 'G22',
        name: 'Parkinsonismo em doenças classificadas em outra parte',
      },
      {
        code: 'G23',
        name: 'Outras doenças degenerativas dos gânglios da base',
      },
      {
        code: 'G24',
        name: 'Distonia',
      },
      {
        code: 'G25',
        name: 'Outras doenças extrapiramidais e transtornos dos movimentos',
      },
      {
        code: 'G26',
        name: 'Doenças extrapiramidais e transtornos dos movimentos em doenças classificadas em outra parte',
      },
      {
        code: 'G30',
        name: 'Doença de Alzheimer',
      },
      {
        code: 'G31',
        name: 'Outras doenças degenerativas do sistema nervoso não classificadas em outra parte',
      },
      {
        code: 'G32',
        name: 'Outros transtornos degenerativos do sistema nervoso em doenças classificadas em outra parte',
      },
      {
        code: 'G35',
        name: 'Esclerose múltipla',
      },
      {
        code: 'G36',
        name: 'Outras desmielinizações disseminadas agudas',
      },
      {
        code: 'G37',
        name: 'Outras doenças desmielinizantes do sistema nervoso central',
      },
      {
        code: 'G40',
        name: 'Epilepsia',
      },
      {
        code: 'G41',
        name: 'Estado de mal epiléptico',
      },
      {
        code: 'G43',
        name: 'Enxaqueca',
      },
      {
        code: 'G44',
        name: 'Outras síndromes de algias cefálicas',
      },
      {
        code: 'G45',
        name: 'Acidentes vasculares cerebrais isquêmicos transitórios e síndromes correlatas',
      },
      {
        code: 'G46',
        name: 'Síndromes vasculares cerebrais que ocorrem em doenças cerebrovasculares',
      },
      {
        code: 'G47',
        name: 'Distúrbios do sono',
      },
      {
        code: 'G50',
        name: 'Transtornos do nervo trigêmeo',
      },
      {
        code: 'G51',
        name: 'Transtornos do nervo facial',
      },
      {
        code: 'G52',
        name: 'Transtornos de outros nervos cranianos',
      },
      {
        code: 'G53',
        name: 'Transtornos dos nervos cranianos em doenças classificadas em outra parte',
      },
      {
        code: 'G54',
        name: 'Transtornos das raízes e dos plexos nervosos',
      },
      {
        code: 'G55',
        name: 'Compressões das raízes e dos plexos nervosos em doenças classificadas em outra parte',
      },
      {
        code: 'G56',
        name: 'Mononeuropatias dos membros superiores',
      },
      {
        code: 'G57',
        name: 'Mononeuropatias dos membros inferiores',
      },
      {
        code: 'G58',
        name: 'Outras mononeuropatias',
      },
      {
        code: 'G59',
        name: 'Mononeuropatias em doenças classificadas em outra parte',
      },
      {
        code: 'G60',
        name: 'Neuropatia hereditária e idiopática',
      },
      {
        code: 'G61',
        name: 'Polineuropatia inflamatória',
      },
      {
        code: 'G62',
        name: 'Outras polineuropatias',
      },
      {
        code: 'G63',
        name: 'Polineuropatia em doenças classificadas em outra parte',
      },
      {
        code: 'G64',
        name: 'Outros transtornos do sistema nervoso periférico',
      },
      {
        code: 'G70',
        name: 'Miastenia gravis e outros transtornos neuromusculares',
      },
      {
        code: 'G71',
        name: 'Transtornos primários dos músculos',
      },
      {
        code: 'G72',
        name: 'Outras miopatias',
      },
      {
        code: 'G73',
        name: 'Transtornos da junção mioneural e dos músculos em doenças classificadas em outra parte',
      },
      {
        code: 'G80',
        name: 'Paralisia cerebral',
      },
      {
        code: 'G81',
        name: 'Hemiplegia',
      },
      {
        code: 'G82',
        name: 'Paraplegia e tetraplegia',
      },
      {
        code: 'G83',
        name: 'Outras síndromes paralíticas',
      },
      {
        code: 'G90',
        name: 'Transtornos do sistema nervoso autônomo',
      },
      {
        code: 'G91',
        name: 'Hidrocefalia',
      },
      {
        code: 'G92',
        name: 'Encefalopatia tóxica',
      },
      {
        code: 'G93',
        name: 'Outros transtornos do encéfalo',
      },
      {
        code: 'G94',
        name: 'Outros transtornos do encéfalo em doenças classificadas em outra parte',
      },
      {
        code: 'G95',
        name: 'Outras doenças da medula espinal',
      },
      {
        code: 'G96',
        name: 'Outros transtornos do sistema nervoso central',
      },
      {
        code: 'G97',
        name: 'Transtornos pós-procedimento do sistema nervoso não classificados em outra parte',
      },
      {
        code: 'G98',
        name: 'Outros transtornos do sistema nervoso não classificados em outra parte',
      },
      {
        code: 'G99',
        name: 'Outros transtornos do sistema nervoso em doenças classificadas em outra parte',
      },
      {
        code: 'H00',
        name: 'Hordéolo e calázio',
      },
      {
        code: 'H01',
        name: 'Outras inflamações da pálpebra',
      },
      {
        code: 'H02',
        name: 'Outros transtornos da pálpebra',
      },
      {
        code: 'H03',
        name: 'Transtornos da pálpebra em doenças classificadas em outras partes',
      },
      {
        code: 'H04',
        name: 'Transtornos do aparelho lacrimal',
      },
      {
        code: 'H05',
        name: 'Transtornos da órbita',
      },
      {
        code: 'H06',
        name: 'Transtornos do aparelho lacrimal e da órbita em doenças classificadas em outra parte',
      },
      {
        code: 'H10',
        name: 'Conjuntivite',
      },
      {
        code: 'H11',
        name: 'Outros transtornos da conjuntiva',
      },
      {
        code: 'H13',
        name: 'Transtornos da conjuntiva em doenças classificadas em outra parte',
      },
      {
        code: 'H15',
        name: 'Transtornos da esclerótica',
      },
      {
        code: 'H16',
        name: 'Ceratite',
      },
      {
        code: 'H17',
        name: 'Cicatrizes e opacidades da córnea',
      },
      {
        code: 'H18',
        name: 'Outros transtornos da córnea',
      },
      {
        code: 'H19',
        name: 'Transtorno da esclerótica e da córnea em doenças classificadas em outra parte',
      },
      {
        code: 'H20',
        name: 'Iridociclite',
      },
      {
        code: 'H21',
        name: 'Outros transtornos da íris e do corpo ciliar',
      },
      {
        code: 'H22',
        name: 'Transtornos da íris e do corpo ciliar em doenças classificadas em outra parte',
      },
      {
        code: 'H25',
        name: 'Catarata senil',
      },
      {
        code: 'H26',
        name: 'Outras cataratas',
      },
      {
        code: 'H27',
        name: 'Outros transtornos do cristalino',
      },
      {
        code: 'H28',
        name: 'Catarata e outros transtornos do cristalino em doenças classificadas em outra parte',
      },
      {
        code: 'H30',
        name: 'Inflamação coriorretiniana',
      },
      {
        code: 'H31',
        name: 'Outros transtornos da coróide',
      },
      {
        code: 'H32',
        name: 'Transtornos coriorretinianos em doenças classificadas em outra parte',
      },
      {
        code: 'H33',
        name: 'Descolamentos e defeitos da retina',
      },
      {
        code: 'H34',
        name: 'Oclusões vasculares da retina',
      },
      {
        code: 'H35',
        name: 'Outros transtornos da retina',
      },
      {
        code: 'H36',
        name: 'Transtornos da retina em doenças classificadas em outra parte',
      },
      {
        code: 'H40',
        name: 'Glaucoma',
      },
      {
        code: 'H42',
        name: 'Glaucoma em doenças classificadas em outra parte',
      },
      {
        code: 'H43',
        name: 'Transtornos do humor vítreo',
      },
      {
        code: 'H44',
        name: 'Transtornos do globo ocular',
      },
      {
        code: 'H45',
        name: 'Transtornos do humor vítreo e do globo ocular em doenças classificadas em outra parte',
      },
      {
        code: 'H46',
        name: 'Neurite óptica',
      },
      {
        code: 'H47',
        name: 'Outros transtornos do nervo óptico e das vias ópticas',
      },
      {
        code: 'H48',
        name: 'Transtornos do nervo óptico [segundo par] e das vias ópticas em doenças classificadas em outra parte',
      },
      {
        code: 'H49',
        name: 'Estrabismo paralítico',
      },
      {
        code: 'H50',
        name: 'Outros estrabismos',
      },
      {
        code: 'H51',
        name: 'Outros transtornos do movimento binocular',
      },
      {
        code: 'H52',
        name: 'Transtornos da refração e da acomodação',
      },
      {
        code: 'H53',
        name: 'Distúrbios visuais',
      },
      {
        code: 'H54',
        name: 'Cegueira e visão subnormal',
      },
      {
        code: 'H55',
        name: 'Nistagmo e outros movimentos irregulares do olho',
      },
      {
        code: 'H57',
        name: 'Outros transtornos do olho e anexos',
      },
      {
        code: 'H58',
        name: 'Outros transtornos do olho e anexos em doenças classificadas em outra parte',
      },
      {
        code: 'H59',
        name: 'Transtornos do olho e anexos pós-procedimento não classificados em outra parte',
      },
      {
        code: 'H60',
        name: 'Otite externa',
      },
      {
        code: 'H61',
        name: 'Outros transtornos do ouvido externo',
      },
      {
        code: 'H62',
        name: 'Transtornos do ouvido externo em doenças classificadas em outra parte',
      },
      {
        code: 'H65',
        name: 'Otite média não-supurativa',
      },
      {
        code: 'H66',
        name: 'Otite média supurativa e as não especificadas',
      },
      {
        code: 'H67',
        name: 'Otite média em doenças classificadas em outra parte',
      },
      {
        code: 'H68',
        name: 'Salpingite e obstrução da trompa de Eustáquio',
      },
      {
        code: 'H69',
        name: 'Outros transtornos da trompa de Eustáquio',
      },
      {
        code: 'H70',
        name: 'Mastoidite e afecções correlatas',
      },
      {
        code: 'H71',
        name: 'Colesteatoma do ouvido médio',
      },
      {
        code: 'H72',
        name: 'Perfuração da membrana do tímpano',
      },
      {
        code: 'H73',
        name: 'Outros transtornos da membrana do tímpano',
      },
      {
        code: 'H74',
        name: 'Outros transtornos do ouvido médio e da mastóide',
      },
      {
        code: 'H75',
        name: 'Outros transtornos do ouvido médio e da mastóide em doenças classificadas em outra parte',
      },
      {
        code: 'H80',
        name: 'Otosclerose',
      },
      {
        code: 'H81',
        name: 'Transtornos da função vestibular',
      },
      {
        code: 'H82',
        name: 'Síndromes vertiginosas em doenças classificadas em outra parte',
      },
      {
        code: 'H83',
        name: 'Outros transtornos do ouvido interno',
      },
      {
        code: 'H90',
        name: 'Perda de audição por transtorno de condução e/ou neuro-sensorial',
      },
      {
        code: 'H91',
        name: 'Outras perdas de audição',
      },
      {
        code: 'H92',
        name: 'Otalgia e secreção auditiva',
      },
      {
        code: 'H93',
        name: 'Outros transtornos do ouvido não classificados em outra parte',
      },
      {
        code: 'H94',
        name: 'Outros transtornos do ouvido em doenças classificadas em outra parte',
      },
      {
        code: 'H95',
        name: 'Transtornos do ouvido e da apófise mastóide pós-procedimentos, não classificados em outra parte',
      },
      {
        code: 'I00',
        name: 'Febre reumática sem menção de comprometimento do coração',
      },
      {
        code: 'I01',
        name: 'Febre reumática com comprometimento do coração',
      },
      {
        code: 'I02',
        name: 'Coréia reumática',
      },
      {
        code: 'I05',
        name: 'Doenças reumáticas da valva mitral',
      },
      {
        code: 'I06',
        name: 'Doenças reumáticas da valva aórtica',
      },
      {
        code: 'I07',
        name: 'Doenças reumáticas da valva tricúspide',
      },
      {
        code: 'I08',
        name: 'Doenças de múltiplas valvas',
      },
      {
        code: 'I09',
        name: 'Outras doenças reumáticas do coração',
      },
      {
        code: 'I10',
        name: 'Hipertensão essencial (primária)',
      },
      {
        code: 'I11',
        name: 'Doença cardíaca hipertensiva',
      },
      {
        code: 'I12',
        name: 'Doença renal hipertensiva',
      },
      {
        code: 'I13',
        name: 'Doença cardíaca e renal hipertensiva',
      },
      {
        code: 'I15',
        name: 'Hipertensão secundária',
      },
      {
        code: 'I20',
        name: 'Angina pectoris',
      },
      {
        code: 'I21',
        name: 'Infarto agudo do miocárdio',
      },
      {
        code: 'I22',
        name: 'Infarto do miocárdio recorrente',
      },
      {
        code: 'I23',
        name: 'Algumas complicações atuais subseqüentes ao infarto agudo do miocárdio',
      },
      {
        code: 'I24',
        name: 'Outras doenças isquêmicas agudas do coração',
      },
      {
        code: 'I25',
        name: 'Doença isquêmica crônica do coração',
      },
      {
        code: 'I26',
        name: 'Embolia pulmonar',
      },
      {
        code: 'I27',
        name: 'Outras formas de doença cardíaca pulmonar',
      },
      {
        code: 'I28',
        name: 'Outras doenças dos vasos pulmonares',
      },
      {
        code: 'I30',
        name: 'Pericardite aguda',
      },
      {
        code: 'I31',
        name: 'Outras doenças do pericárdio',
      },
      {
        code: 'I32',
        name: 'Pericardite em doenças classificadas em outra parte',
      },
      {
        code: 'I33',
        name: 'Endocardite aguda e subaguda',
      },
      {
        code: 'I34',
        name: 'Transtornos não-reumáticos da valva mitral',
      },
      {
        code: 'I35',
        name: 'Transtornos não-reumáticos da valva aórtica',
      },
      {
        code: 'I36',
        name: 'Transtornos não-reumáticos da valva tricúspide',
      },
      {
        code: 'I37',
        name: 'Transtornos da valva pulmonar',
      },
      {
        code: 'I38',
        name: 'Endocardite de valva não especificada',
      },
      {
        code: 'I39',
        name: 'Endocardite e transtornos valvulares cardíacos em doenças classificadas em outra parte',
      },
      {
        code: 'I40',
        name: 'Miocardite aguda',
      },
      {
        code: 'I41',
        name: 'Miocardite em doenças classificadas em outra parte',
      },
      {
        code: 'I42',
        name: 'Cardiomiopatias',
      },
      {
        code: 'I43',
        name: 'Cardiomiopatia em doenças classificadas em outra parte',
      },
      {
        code: 'I44',
        name: 'Bloqueio atrioventricular e do ramo esquerdo',
      },
      {
        code: 'I45',
        name: 'Outros transtornos de condução',
      },
      {
        code: 'I46',
        name: 'Parada cardíaca',
      },
      {
        code: 'I47',
        name: 'Taquicardia paroxística',
      },
      {
        code: 'I48',
        name: 'Flutter e fibrilação atrial',
      },
      {
        code: 'I49',
        name: 'Outras arritmias cardíacas',
      },
      {
        code: 'I50',
        name: 'Insuficiência cardíaca',
      },
      {
        code: 'I51',
        name: 'Complicações de cardiopatias e doenças cardíacas mal definidas',
      },
      {
        code: 'I52',
        name: 'Outras afecções cardíacas em doenças classificadas em outra parte',
      },
      {
        code: 'I60',
        name: 'Hemorragia subaracnóide',
      },
      {
        code: 'I61',
        name: 'Hemorragia intracerebral',
      },
      {
        code: 'I62',
        name: 'Outras hemorragias intracranianas não-traumáticas',
      },
      {
        code: 'I63',
        name: 'Infarto cerebral',
      },
      {
        code: 'I64',
        name: 'Acidente vascular cerebral, não especificado como hemorrágico ou isquêmico',
      },
      {
        code: 'I65',
        name: 'Oclusão e estenose de artérias pré-cerebrais que não resultam em infarto cerebral',
      },
      {
        code: 'I66',
        name: 'Oclusão e estenose de artérias cerebrais que não resultam em infarto cerebral',
      },
      {
        code: 'I67',
        name: 'Outras doenças cerebrovasculares',
      },
      {
        code: 'I68',
        name: 'Transtornos cerebrovasculares em doenças classificadas em outra parte',
      },
      {
        code: 'I69',
        name: 'Seqüelas de doenças cerebrovasculares',
      },
      {
        code: 'I70',
        name: 'Aterosclerose',
      },
      {
        code: 'I71',
        name: 'Aneurisma e dissecção da aorta',
      },
      {
        code: 'I72',
        name: 'Outros aneurismas',
      },
      {
        code: 'I73',
        name: 'Outras doenças vasculares periféricas',
      },
      {
        code: 'I74',
        name: 'Embolia e trombose arteriais',
      },
      {
        code: 'I77',
        name: 'Outras afecções das artérias e arteríolas',
      },
      {
        code: 'I78',
        name: 'Doenças dos capilares',
      },
      {
        code: 'I79',
        name: 'Transtornos das artérias, das arteríolas e dos capilares em doenças classificadas em outra parte',
      },
      {
        code: 'I80',
        name: 'Flebite e tromboflebite',
      },
      {
        code: 'I81',
        name: 'Trombose da veia porta',
      },
      {
        code: 'I82',
        name: 'Outra embolia e trombose venosas',
      },
      {
        code: 'I83',
        name: 'Varizes dos membros inferiores',
      },
      {
        code: 'I84',
        name: 'Hemorróidas',
      },
      {
        code: 'I85',
        name: 'Varizes esofagianas',
      },
      {
        code: 'I86',
        name: 'Varizes de outras localizações',
      },
      {
        code: 'I87',
        name: 'Outros transtornos das veias',
      },
      {
        code: 'I88',
        name: 'Linfadenite inespecífica',
      },
      {
        code: 'I89',
        name: 'Outros transtornos não-infecciosos dos vasos linfáticos e dos gânglios linfáticos',
      },
      {
        code: 'I95',
        name: 'Hipotensão',
      },
      {
        code: 'I97',
        name: 'Transtornos do aparelho circulatório, subseqüentes a procedimentos não classificados em outra parte',
      },
      {
        code: 'I98',
        name: 'Outros transtornos do aparelho circulatório em doenças classificadas em outra parte',
      },
      {
        code: 'I99',
        name: 'Outros transtornos do aparelho circulatório e os não especificados',
      },
      {
        code: 'J00',
        name: 'Nasofaringite aguda [resfriado comum]',
      },
      {
        code: 'J01',
        name: 'Sinusite aguda',
      },
      {
        code: 'J02',
        name: 'Faringite aguda',
      },
      {
        code: 'J03',
        name: 'Amigdalite aguda',
      },
      {
        code: 'J04',
        name: 'Laringite e traqueíte agudas',
      },
      {
        code: 'J05',
        name: 'Laringite obstrutiva aguda [crupe] e epiglotite',
      },
      {
        code: 'J06',
        name: 'Infecções agudas das vias aéreas superiores de localizações múltiplas e não especificadas',
      },
      {
        code: 'J09',
        name: 'Influenza [gripe] devida a vírus identificado da gripe aviária',
      },
      {
        code: 'J10',
        name: 'Influenza devida a outro vírus da influenza [gripe] identificado',
      },
      {
        code: 'J11',
        name: 'Influenza [gripe] devida a vírus não identificado',
      },
      {
        code: 'J12',
        name: 'Pneumonia viral não classificada em outra parte',
      },
      {
        code: 'J13',
        name: 'Pneumonia devida a Streptococcus pneumoniae',
      },
      {
        code: 'J14',
        name: 'Pneumonia devida a Haemophilus infuenzae',
      },
      {
        code: 'J15',
        name: 'Pneumonia bacteriana não classificada em outra parte',
      },
      {
        code: 'J16',
        name: 'Pneumonia devida a outros microorganismos infecciosos especificados não classificados em outra parte',
      },
      {
        code: 'J17',
        name: 'Pneumonia em doenças classificadas em outra parte',
      },
      {
        code: 'J18',
        name: 'Pneumonia por microorganismo não especificada',
      },
      {
        code: 'J20',
        name: 'Bronquite aguda',
      },
      {
        code: 'J21',
        name: 'Bronquiolite aguda',
      },
      {
        code: 'J22',
        name: 'Infecções agudas não especificada das vias aéreas inferiores',
      },
      {
        code: 'J30',
        name: 'Rinite alérgica e vasomotora',
      },
      {
        code: 'J31',
        name: 'Rinite, nasofaringite e faringite crônicas',
      },
      {
        code: 'J32',
        name: 'Sinusite crônica',
      },
      {
        code: 'J33',
        name: 'Pólipo nasal',
      },
      {
        code: 'J34',
        name: 'Outros transtornos do nariz e dos seios paranasais',
      },
      {
        code: 'J35',
        name: 'Doenças crônicas das amígdalas e das adenóides',
      },
      {
        code: 'J36',
        name: 'Abscesso periamigdaliano',
      },
      {
        code: 'J37',
        name: 'Laringite e laringotraqueíte crônicas',
      },
      {
        code: 'J38',
        name: 'Doenças das cordas vocais e da laringe não classificadas em outra parte',
      },
      {
        code: 'J39',
        name: 'Outras doenças das vias aéreas superiores',
      },
      {
        code: 'J40',
        name: 'Bronquite não especificada como aguda ou crônica',
      },
      {
        code: 'J41',
        name: 'Bronquite crônica simples e a mucopurulenta',
      },
      {
        code: 'J42',
        name: 'Bronquite crônica não especificada',
      },
      {
        code: 'J43',
        name: 'Enfisema',
      },
      {
        code: 'J44',
        name: 'Outras doenças pulmonares obstrutivas crônicas',
      },
      {
        code: 'J45',
        name: 'Asma',
      },
      {
        code: 'J46',
        name: 'Estado de mal asmático',
      },
      {
        code: 'J47',
        name: 'Bronquectasia',
      },
      {
        code: 'J60',
        name: 'Pneumoconiose dos mineiros de carvão',
      },
      {
        code: 'J61',
        name: 'Pneumoconiose devida a amianto [asbesto] e outras fibras minerais',
      },
      {
        code: 'J62',
        name: 'Pneumoconiose devida a poeira que contenham sílica',
      },
      {
        code: 'J63',
        name: 'Pneumoconiose devida a outras poeiras inorgânicas',
      },
      {
        code: 'J64',
        name: 'Pneumoconiose não especificada',
      },
      {
        code: 'J65',
        name: 'Pneumoconiose associada com tuberculose',
      },
      {
        code: 'J66',
        name: 'Doenças das vias aéreas devida a poeiras orgânicas específicas',
      },
      {
        code: 'J67',
        name: 'Pneumonite de hipersensibilidade devida a poeiras orgânicas',
      },
      {
        code: 'J68',
        name: 'Afecções respiratórias devidas a inalação de produtos químicos, gases, fumaças e vapores',
      },
      {
        code: 'J69',
        name: 'Pneumonite devida a sólidos e líquidos',
      },
      {
        code: 'J70',
        name: 'Afecções respiratórias devida a outros agentes externos',
      },
      {
        code: 'J80',
        name: 'Síndrome do desconforto respiratório do adulto',
      },
      {
        code: 'J81',
        name: 'Edema pulmonar, não especificado de outra forma',
      },
      {
        code: 'J82',
        name: 'Eosinofilia pulmonar, não classificada em outra parte',
      },
      {
        code: 'J84',
        name: 'Outras doenças pulmonares intersticiais',
      },
      {
        code: 'J85',
        name: 'Abscesso do pulmão e do mediastino',
      },
      {
        code: 'J86',
        name: 'Piotórax',
      },
      {
        code: 'J90',
        name: 'Derrame pleural não classificado em outra parte',
      },
      {
        code: 'J91',
        name: 'Derrame pleural em afecções classificadas em outra parte',
      },
      {
        code: 'J92',
        name: 'Placas pleurais',
      },
      {
        code: 'J93',
        name: 'Pneumotórax',
      },
      {
        code: 'J94',
        name: 'Outras afecções pleurais',
      },
      {
        code: 'J95',
        name: 'Afecções respiratórias pós-procedimentos não classificadas em outra parte',
      },
      {
        code: 'J96',
        name: 'Insuficiência respiratória não classificada de outra parte',
      },
      {
        code: 'J98',
        name: 'Outros transtornos respiratórios',
      },
      {
        code: 'J99',
        name: 'Transtornos respiratórios em doenças classificadas em outra parte',
      },
      {
        code: 'K00',
        name: 'Distúrbios do desenvolvimento e da erupção dos dentes',
      },
      {
        code: 'K01',
        name: 'Dentes inclusos e impactados',
      },
      {
        code: 'K02',
        name: 'Cárie dentária',
      },
      {
        code: 'K03',
        name: 'Outras doenças dos tecidos dentários duros',
      },
      {
        code: 'K04',
        name: 'Doenças da polpa e dos tecidos periapicais',
      },
      {
        code: 'K05',
        name: 'Gengivite e doenças periodontais',
      },
      {
        code: 'K06',
        name: 'Outros transtornos da gengiva e do rebordo alveolar sem dentes',
      },
      {
        code: 'K07',
        name: 'Anomalias dentofaciais (inclusive a maloclusão)',
      },
      {
        code: 'K08',
        name: 'Outros transtornos dos dentes e de suas estruturas de sustentação',
      },
      {
        code: 'K09',
        name: 'Cistos da região bucal não classificados em outra parte',
      },
      {
        code: 'K10',
        name: 'Outras doenças dos maxilares',
      },
      {
        code: 'K11',
        name: 'Doenças das glândulas salivares',
      },
      {
        code: 'K12',
        name: 'Estomatite e lesões correlatas',
      },
      {
        code: 'K13',
        name: 'Outras doenças do lábio e da mucosa oral',
      },
      {
        code: 'K14',
        name: 'Doenças da língua',
      },
      {
        code: 'K20',
        name: 'Esofagite',
      },
      {
        code: 'K21',
        name: 'Doença de refluxo gastroesofágico',
      },
      {
        code: 'K22',
        name: 'Outras doenças do esôfago',
      },
      {
        code: 'K23',
        name: 'Transtornos do esôfago em doenças classificadas em outra parte',
      },
      {
        code: 'K25',
        name: 'Úlcera gástrica',
      },
      {
        code: 'K26',
        name: 'Úlcera duodenal',
      },
      {
        code: 'K27',
        name: 'Úlcera péptica de localização não especificada',
      },
      {
        code: 'K28',
        name: 'Úlcera gastrojejunal',
      },
      {
        code: 'K29',
        name: 'Gastrite e duodenite',
      },
      {
        code: 'K30',
        name: 'Dispepsia',
      },
      {
        code: 'K31',
        name: 'Outras doenças do estômago e do duodeno',
      },
      {
        code: 'K35',
        name: 'Apendicite aguda',
      },
      {
        code: 'K36',
        name: 'Outras formas de apendicite',
      },
      {
        code: 'K37',
        name: 'Apendicite, sem outras especificações',
      },
      {
        code: 'K38',
        name: 'Outras doenças do apêndice',
      },
      {
        code: 'K40',
        name: 'Hérnia inguinal',
      },
      {
        code: 'K41',
        name: 'Hérnia femoral',
      },
      {
        code: 'K42',
        name: 'Hérnia umbilical',
      },
      {
        code: 'K43',
        name: 'Hérnia ventral',
      },
      {
        code: 'K44',
        name: 'Hérnia diafragmática',
      },
      {
        code: 'K45',
        name: 'Outras hérnias abdominais',
      },
      {
        code: 'K46',
        name: 'Hérnia abdominal não especificada',
      },
      {
        code: 'K50',
        name: 'Doença de Crohn [enterite regional]',
      },
      {
        code: 'K51',
        name: 'Colite ulcerativa',
      },
      {
        code: 'K52',
        name: 'Outras gastroenterites e colites não-infecciosas',
      },
      {
        code: 'K55',
        name: 'Transtornos vasculares do intestino',
      },
      {
        code: 'K56',
        name: 'Íleo paralítico e obstrução intestinal sem hérnia',
      },
      {
        code: 'K57',
        name: 'Doença diverticular do intestino',
      },
      {
        code: 'K58',
        name: 'Síndrome do cólon irritável',
      },
      {
        code: 'K59',
        name: 'Outros transtornos funcionais do intestino',
      },
      {
        code: 'K60',
        name: 'Fissura e fístula das regiões anal e retal',
      },
      {
        code: 'K61',
        name: 'Abscesso das regiões anal e retal',
      },
      {
        code: 'K62',
        name: 'Outras doenças do reto e do ânus',
      },
      {
        code: 'K63',
        name: 'Outras doenças do intestino',
      },
      {
        code: 'K65',
        name: 'Peritonite',
      },
      {
        code: 'K66',
        name: 'Outros transtornos do peritônio',
      },
      {
        code: 'K67',
        name: 'Comprometimento do peritônio, em doenças infecciosas classificadas em outra parte',
      },
      {
        code: 'K70',
        name: 'Doença alcoólica do fígado',
      },
      {
        code: 'K71',
        name: 'Doença hepática tóxica',
      },
      {
        code: 'K72',
        name: 'Insuficiência hepática não classificada em outra parte',
      },
      {
        code: 'K73',
        name: 'Hepatite crônica não classificada em outra parte',
      },
      {
        code: 'K74',
        name: 'Fibrose e cirrose hepáticas',
      },
      {
        code: 'K75',
        name: 'Outras doenças inflamatórias do fígado',
      },
      {
        code: 'K76',
        name: 'Outras doenças do fígado',
      },
      {
        code: 'K77',
        name: 'Transtornos do fígado em doenças classificadas em outra parte',
      },
      {
        code: 'K80',
        name: 'Colelitíase',
      },
      {
        code: 'K81',
        name: 'Colecistite',
      },
      {
        code: 'K82',
        name: 'Outras doenças da vesícula biliar',
      },
      {
        code: 'K83',
        name: 'Outras doenças das vias biliares',
      },
      {
        code: 'K85',
        name: 'Pancreatite aguda',
      },
      {
        code: 'K86',
        name: 'Outras doenças do pâncreas',
      },
      {
        code: 'K87',
        name: 'Transtornos da vesícula biliar, das vias biliares e do pâncreas em doenças classificadas em outra parte',
      },
      {
        code: 'K90',
        name: 'Má-absorção intestinal',
      },
      {
        code: 'K91',
        name: 'Transtornos do aparelho digestivo pós-procedimentos, não classificados em outra parte',
      },
      {
        code: 'K92',
        name: 'Outras doenças do aparelho digestivo',
      },
      {
        code: 'K93',
        name: 'Transtornos de outros órgãos digestivos em doenças classificadas em outra parte',
      },
      {
        code: 'L00',
        name: 'Síndrome da pele escaldada estafilocócica do recém-nascido',
      },
      {
        code: 'L01',
        name: 'Impetigo',
      },
      {
        code: 'L02',
        name: 'Abscesso cutâneo, furúnculo e antraz',
      },
      {
        code: 'L03',
        name: 'Celulite (Flegmão)',
      },
      {
        code: 'L04',
        name: 'Linfadenite aguda',
      },
      {
        code: 'L05',
        name: 'Cisto pilonidal',
      },
      {
        code: 'L08',
        name: 'Outras infecções localizadas da pele e do tecido subcutâneo',
      },
      {
        code: 'L10',
        name: 'Pênfigo',
      },
      {
        code: 'L11',
        name: 'Outras afecções acantolíticas',
      },
      {
        code: 'L12',
        name: 'Penfigóide',
      },
      {
        code: 'L13',
        name: 'Outras afecções bolhosas',
      },
      {
        code: 'L14',
        name: 'Afecções bolhosas em doenças classificadas em outra parte',
      },
      {
        code: 'L20',
        name: 'Dermatite atópica',
      },
      {
        code: 'L21',
        name: 'Dermatite seborréica',
      },
      {
        code: 'L22',
        name: 'Dermatite das fraldas',
      },
      {
        code: 'L23',
        name: 'Dermatites alérgicas de contato',
      },
      {
        code: 'L24',
        name: 'Dermatites de contato por irritantes',
      },
      {
        code: 'L25',
        name: 'Dermatite de contato não especificada',
      },
      {
        code: 'L26',
        name: 'Dermatite esfoliativa',
      },
      {
        code: 'L27',
        name: 'Dermatite devida a substâncias de uso interno',
      },
      {
        code: 'L28',
        name: 'Líquen simples crônico e prurigo',
      },
      {
        code: 'L29',
        name: 'Prurido',
      },
      {
        code: 'L30',
        name: 'Outras dermatites',
      },
      {
        code: 'L40',
        name: 'Psoríase',
      },
      {
        code: 'L41',
        name: 'Parapsoríase',
      },
      {
        code: 'L42',
        name: 'Pitiríase rósea',
      },
      {
        code: 'L43',
        name: 'Líquen plano',
      },
      {
        code: 'L44',
        name: 'Outras afecções pápulo-descamativas',
      },
      {
        code: 'L45',
        name: 'Afecções pápulo-descamativas em doenças classificadas em outra parte',
      },
      {
        code: 'L50',
        name: 'Urticária',
      },
      {
        code: 'L51',
        name: 'Eritema polimorfo (eritema multiforme)',
      },
      {
        code: 'L52',
        name: 'Eritema nodoso',
      },
      {
        code: 'L53',
        name: 'Outras afecções eritematosas',
      },
      {
        code: 'L54',
        name: 'Eritema em doenças classificadas em outra parte',
      },
      {
        code: 'L55',
        name: 'Queimadura solar',
      },
      {
        code: 'L56',
        name: 'Outras alterações agudas da pele devidas a radiação ultravioleta',
      },
      {
        code: 'L57',
        name: 'Alterações da pele devidas à exposição crônica à radiação não ionizante',
      },
      {
        code: 'L58',
        name: 'Radiodermatite',
      },
      {
        code: 'L59',
        name: 'Outras afecções da pele e do tecido subcutâneo relacionadas com a radiação',
      },
      {
        code: 'L60',
        name: 'Afecções das unhas',
      },
      {
        code: 'L62',
        name: 'Afecções das unhas em doenças classificadas em outra parte',
      },
      {
        code: 'L63',
        name: 'Alopécia areata',
      },
      {
        code: 'L64',
        name: 'Alopécia androgênica',
      },
      {
        code: 'L65',
        name: 'Outras formas não cicatriciais da perda de cabelos ou pêlos',
      },
      {
        code: 'L66',
        name: 'Alopécia cicatricial [perda de cabelos ou pêlos, cicatricial]',
      },
      {
        code: 'L67',
        name: 'Anormalidades da cor e do pedículo dos cabelos e dos pêlos',
      },
      {
        code: 'L68',
        name: 'Hipertricose',
      },
      {
        code: 'L70',
        name: 'Acne',
      },
      {
        code: 'L71',
        name: 'Rosácea',
      },
      {
        code: 'L72',
        name: 'Cistos foliculares da pele e do tecido subcutâneo',
      },
      {
        code: 'L73',
        name: 'Outras afecções foliculares',
      },
      {
        code: 'L74',
        name: 'Afecções das glândulas sudoríparas écrinas',
      },
      {
        code: 'L75',
        name: 'Afecções das glândulas sudoríparas apócrinas',
      },
      {
        code: 'L80',
        name: 'Vitiligo',
      },
      {
        code: 'L81',
        name: 'Outros transtornos da pigmentação',
      },
      {
        code: 'L82',
        name: 'Ceratose seborréica',
      },
      {
        code: 'L83',
        name: 'Acantose nigricans',
      },
      {
        code: 'L84',
        name: 'Calos e calosidades',
      },
      {
        code: 'L85',
        name: 'Outras formas de espessamento epidérmico',
      },
      {
        code: 'L86',
        name: 'Ceratodermia em doenças classificadas em outra parte',
      },
      {
        code: 'L87',
        name: 'Transtornos da eliminação transepidérmica',
      },
      {
        code: 'L88',
        name: 'Piodermite gangrenosa',
      },
      {
        code: 'L89',
        name: 'Úlcera de decúbito',
      },
      {
        code: 'L90',
        name: 'Afecções atróficas da pele',
      },
      {
        code: 'L91',
        name: 'Afecções hipertróficas da pele',
      },
      {
        code: 'L92',
        name: 'Afecções granulomatosas da pele e do tecido subcutâneo',
      },
      {
        code: 'L93',
        name: 'Lúpus eritematoso',
      },
      {
        code: 'L94',
        name: 'Outras afecções localizadas do tecido conjuntivo',
      },
      {
        code: 'L95',
        name: 'Vasculite limitada a pele não classificadas em outra parte',
      },
      {
        code: 'L97',
        name: 'Úlcera dos membros inferiores não classificada em outra parte',
      },
      {
        code: 'L98',
        name: 'Outras afecções da pele e do tecido subcutâneo não classificadas em outra parte',
      },
      {
        code: 'L99',
        name: 'Outras afecções da pele e do tecido subcutâneo em doenças classificadas em outra parte',
      },
      {
        code: 'M00',
        name: 'Artrite piogênica',
      },
      {
        code: 'M01',
        name: 'Infecções diretas da articulação em doenças infecciosas e parasitárias classificadas em outra parte',
      },
      {
        code: 'M02',
        name: 'Artropatias reacionais',
      },
      {
        code: 'M03',
        name: 'Artropatias pós-infecciosas e reacionais em doenças infecciosas classificadas em outra parte',
      },
      {
        code: 'M05',
        name: 'Artrite reumatóide soro-positiva',
      },
      {
        code: 'M06',
        name: 'Outras artrites reumatóides',
      },
      {
        code: 'M07',
        name: 'Artropatias psoriásicas e enteropáticas',
      },
      {
        code: 'M08',
        name: 'Artrite juvenil',
      },
      {
        code: 'M09',
        name: 'Artrite juvenil em doenças classificadas em outra parte',
      },
      {
        code: 'M10',
        name: 'Gota',
      },
      {
        code: 'M11',
        name: 'Outras artropatias por deposição de cristais',
      },
      {
        code: 'M12',
        name: 'Outras artropatias especificadas',
      },
      {
        code: 'M13',
        name: 'Outras artrites',
      },
      {
        code: 'M14',
        name: 'Artropatias em outras doenças classificadas em outra parte',
      },
      {
        code: 'M15',
        name: 'Poliartrose',
      },
      {
        code: 'M16',
        name: 'Coxartrose [artrose do quadril]',
      },
      {
        code: 'M17',
        name: 'Gonartrose [artrose do joelho]',
      },
      {
        code: 'M18',
        name: 'Artrose da primeira articulação carpometacarpiana',
      },
      {
        code: 'M19',
        name: 'Outras artroses',
      },
      {
        code: 'M20',
        name: 'Deformidades adquiridas dos dedos das mãos e dos pés',
      },
      {
        code: 'M21',
        name: 'Outras deformidades adquiridas dos membros',
      },
      {
        code: 'M22',
        name: 'Transtornos da rótula [patela]',
      },
      {
        code: 'M23',
        name: 'Transtornos internos dos joelhos',
      },
      {
        code: 'M24',
        name: 'Outros transtornos articulares específicos',
      },
      {
        code: 'M25',
        name: 'Outros transtornos articulares não classificados em outra parte',
      },
      {
        code: 'M30',
        name: 'Poliarterite nodosa e afecções correlatas',
      },
      {
        code: 'M31',
        name: 'Outras vasculopatias necrotizantes',
      },
      {
        code: 'M32',
        name: 'Lúpus eritematoso disseminado [sistêmico]',
      },
      {
        code: 'M33',
        name: 'Dermatopoliomiosite',
      },
      {
        code: 'M34',
        name: 'Esclerose sistêmica',
      },
      {
        code: 'M35',
        name: 'Outras afecções sistêmicas do tecido conjuntivo',
      },
      {
        code: 'M36',
        name: 'Doenças sistêmicas do tecido conjuntivo em doenças classificadas em outra parte',
      },
      {
        code: 'M40',
        name: 'Cifose e lordose',
      },
      {
        code: 'M41',
        name: 'Escoliose',
      },
      {
        code: 'M42',
        name: 'Osteocondrose da coluna vertebral',
      },
      {
        code: 'M43',
        name: 'Outras dorsopatias deformantes',
      },
      {
        code: 'M45',
        name: 'Espondilite ancilosante',
      },
      {
        code: 'M46',
        name: 'Outras espondilopatias inflamatórias',
      },
      {
        code: 'M47',
        name: 'Espondilose',
      },
      {
        code: 'M48',
        name: 'Outras espondilopatias',
      },
      {
        code: 'M49',
        name: 'Espondilopatias em doenças classificadas em outra parte',
      },
      {
        code: 'M50',
        name: 'Transtornos dos discos cervicais',
      },
      {
        code: 'M51',
        name: 'Outros transtornos de discos intervertebrais',
      },
      {
        code: 'M53',
        name: 'Outras dorsopatias não classificadas em outra parte',
      },
      {
        code: 'M54',
        name: 'Dorsalgia',
      },
      {
        code: 'M60',
        name: 'Miosite',
      },
      {
        code: 'M61',
        name: 'Calcificação e ossificação do músculo',
      },
      {
        code: 'M62',
        name: 'Outros transtornos musculares',
      },
      {
        code: 'M63',
        name: 'Transtornos de músculo em doenças classificadas em outra parte',
      },
      {
        code: 'M65',
        name: 'Sinovite e tenossinovite',
      },
      {
        code: 'M66',
        name: 'Ruptura espontânea de sinóvia e de tendão',
      },
      {
        code: 'M67',
        name: 'Outros transtornos das sinóvias e dos tendões',
      },
      {
        code: 'M68',
        name: 'Transtorno de sinóvias e de tendões em doenças classificadas em outra parte',
      },
      {
        code: 'M70',
        name: 'Transtornos dos tecidos moles relacionados com o uso, uso excessivo e pressão',
      },
      {
        code: 'M71',
        name: 'Outras bursopatias',
      },
      {
        code: 'M72',
        name: 'Transtornos fibroblásticos',
      },
      {
        code: 'M73',
        name: 'Transtornos dos tecidos moles em doenças classificadas em outra parte',
      },
      {
        code: 'M75',
        name: 'Lesões do ombro',
      },
      {
        code: 'M76',
        name: 'Entesopatias dos membros inferiores, excluindo pé',
      },
      {
        code: 'M77',
        name: 'Outras entesopatias',
      },
      {
        code: 'M79',
        name: 'Outros transtornos dos tecidos moles, não classificados em outra parte',
      },
      {
        code: 'M80',
        name: 'Osteoporose com fratura patológica',
      },
      {
        code: 'M81',
        name: 'Osteoporose sem fratura patológica',
      },
      {
        code: 'M82',
        name: 'Osteoporose em doenças classificadas em outra parte',
      },
      {
        code: 'M83',
        name: 'Osteomalácia do adulto',
      },
      {
        code: 'M84',
        name: 'Transtornos da continuidade do osso',
      },
      {
        code: 'M85',
        name: 'Outros transtornos da densidade e da estrutura ósseas',
      },
      {
        code: 'M86',
        name: 'Osteomielite',
      },
      {
        code: 'M87',
        name: 'Osteonecrose',
      },
      {
        code: 'M88',
        name: 'Doença de Paget do osso (osteíte deformante)',
      },
      {
        code: 'M89',
        name: 'Outros transtornos ósseos',
      },
      {
        code: 'M90',
        name: 'Osteopatias em doenças classificadas em outra parte',
      },
      {
        code: 'M91',
        name: 'Osteocondrose juvenil do quadril e da pelve',
      },
      {
        code: 'M92',
        name: 'Outras osteocondroses juvenis',
      },
      {
        code: 'M93',
        name: 'Outras osteocondropatias',
      },
      {
        code: 'M94',
        name: 'Outros transtornos das cartilagens',
      },
      {
        code: 'M95',
        name: 'Outras deformidades adquiridas do sistema osteomuscular e do tecido conjuntivo',
      },
      {
        code: 'M96',
        name: 'Transtornos osteomusculares pós-procedimentos não classificados em outra parte',
      },
      {
        code: 'M99',
        name: 'Lesões biomecânicas não classificadas em outra parte',
      },
      {
        code: 'N00',
        name: 'Síndrome nefrítica aguda',
      },
      {
        code: 'N01',
        name: 'Síndrome nefrítica rapidamente progressiva',
      },
      {
        code: 'N02',
        name: 'Hematúria recidivante e persistente',
      },
      {
        code: 'N03',
        name: 'Síndrome nefrítica crônica',
      },
      {
        code: 'N04',
        name: 'Síndrome nefrótica',
      },
      {
        code: 'N05',
        name: 'Síndrome nefrítica não especificada',
      },
      {
        code: 'N06',
        name: 'Proteinúria isolada com lesão morfológica especificada',
      },
      {
        code: 'N07',
        name: 'Nefropatia hereditária não classificada em outra parte',
      },
      {
        code: 'N08',
        name: 'Transtornos glomerulares em doenças classificadas em outra parte',
      },
      {
        code: 'N10',
        name: 'Nefrite túbulo-intersticial aguda',
      },
      {
        code: 'N11',
        name: 'Nefrite túbulo-intersticial crônica',
      },
      {
        code: 'N12',
        name: 'Nefrite túbulo-intersticial não especificada se aguda ou crônica',
      },
      {
        code: 'N13',
        name: 'Uropatia obstrutiva e por refluxo',
      },
      {
        code: 'N14',
        name: 'Afecções tubulares e túbulo-intersticiais induzidas por drogas ou metais pesados',
      },
      {
        code: 'N15',
        name: 'Outras doenças renais túbulo-intersticiais',
      },
      {
        code: 'N16',
        name: 'Transtornos renais túbulo-intersticiais em doenças classificadas em outra parte',
      },
      {
        code: 'N17',
        name: 'Insuficiência renal aguda',
      },
      {
        code: 'N18',
        name: 'Insuficiência renal crônica',
      },
      {
        code: 'N19',
        name: 'Insuficiência renal não especificada',
      },
      {
        code: 'N20',
        name: 'Calculose do rim e do ureter',
      },
      {
        code: 'N21',
        name: 'Calculose do trato urinário inferior',
      },
      {
        code: 'N22',
        name: 'Calculose do trato urinário inferior em doenças classificadas em outra parte',
      },
      {
        code: 'N23',
        name: 'Cólica nefrética não especificada',
      },
      {
        code: 'N25',
        name: 'Transtornos resultantes de função renal tubular alterada',
      },
      {
        code: 'N26',
        name: 'Rim contraído, não especificado',
      },
      {
        code: 'N27',
        name: 'Hipoplasia renal de causa desconhecida',
      },
      {
        code: 'N28',
        name: 'Outros transtornos do rim e do ureter não classificado em outra parte',
      },
      {
        code: 'N29',
        name: 'Outros transtornos do rim e do ureter em doenças classificadas em outra parte',
      },
      {
        code: 'N30',
        name: 'Cistite',
      },
      {
        code: 'N31',
        name: 'Disfunções neuromusculares da bexiga não classificados em outra parte',
      },
      {
        code: 'N32',
        name: 'Outros transtornos da bexiga',
      },
      {
        code: 'N33',
        name: 'Transtornos da bexiga em doenças classificadas em outra parte',
      },
      {
        code: 'N34',
        name: 'Uretrite e síndrome uretral',
      },
      {
        code: 'N35',
        name: 'Estenose da uretra',
      },
      {
        code: 'N36',
        name: 'Outros transtornos da uretra',
      },
      {
        code: 'N37',
        name: 'Transtornos da uretra em doenças classificadas em outra parte',
      },
      {
        code: 'N39',
        name: 'Outros transtornos do trato urinário',
      },
      {
        code: 'N40',
        name: 'Hiperplasia da próstata',
      },
      {
        code: 'N41',
        name: 'Doenças inflamatórias da próstata',
      },
      {
        code: 'N42',
        name: 'Outras afecções da próstata',
      },
      {
        code: 'N43',
        name: 'Hidrocele e espermatocele',
      },
      {
        code: 'N44',
        name: 'Torção do testículo',
      },
      {
        code: 'N45',
        name: 'Orquite e epididimite',
      },
      {
        code: 'N46',
        name: 'Infertilidade masculina',
      },
      {
        code: 'N47',
        name: 'Hipertrofia do prepúcio, fimose e parafimose',
      },
      {
        code: 'N48',
        name: 'Outros transtornos do pênis',
      },
      {
        code: 'N49',
        name: 'Transtornos inflamatórios de órgãos genitais masculinos, não classificados em outra parte',
      },
      {
        code: 'N50',
        name: 'Outros transtornos dos órgãos genitais masculinos',
      },
      {
        code: 'N51',
        name: 'Transtornos dos órgãos genitais masculinos em doenças classificadas em outra parte',
      },
      {
        code: 'N60',
        name: 'Displasias mamárias benignas',
      },
      {
        code: 'N61',
        name: 'Transtornos inflamatórios da mama',
      },
      {
        code: 'N62',
        name: 'Hipertrofia da mama',
      },
      {
        code: 'N63',
        name: 'Nódulo mamário não especificado',
      },
      {
        code: 'N64',
        name: 'Outras doenças da mama',
      },
      {
        code: 'N70',
        name: 'Salpingite e ooforite',
      },
      {
        code: 'N71',
        name: 'Doença inflamatória do útero, exceto o colo',
      },
      {
        code: 'N72',
        name: 'Doença inflamatória do colo do útero',
      },
      {
        code: 'N73',
        name: 'Outras doenças inflamatórias pélvicas femininas',
      },
      {
        code: 'N74',
        name: 'Transtornos inflamatórios da pelve feminina em doenças classificadas em outra parte',
      },
      {
        code: 'N75',
        name: 'Doenças da glândula de Bartholin',
      },
      {
        code: 'N76',
        name: 'Outras afecções inflamatórias da vagina e da vulva',
      },
      {
        code: 'N77',
        name: 'Ulceração e inflamação vulvovaginais em doenças classificadas em outra parte',
      },
      {
        code: 'N80',
        name: 'Endometriose',
      },
      {
        code: 'N81',
        name: 'Prolapso genital feminino',
      },
      {
        code: 'N82',
        name: 'Fístulas do trato genital feminino',
      },
      {
        code: 'N83',
        name: 'Transtornos não-inflamatórios do ovário, da trompa de Falópio e do ligamento largo',
      },
      {
        code: 'N84',
        name: 'Pólipo do trato genital feminino',
      },
      {
        code: 'N85',
        name: 'Outros transtornos não-inflamatórios do útero, exceto do colo do útero',
      },
      {
        code: 'N86',
        name: 'Erosão e ectrópio do colo do útero',
      },
      {
        code: 'N87',
        name: 'Displasia do colo do útero',
      },
      {
        code: 'N88',
        name: 'Outros transtornos não-inflamatórios do colo do útero',
      },
      {
        code: 'N89',
        name: 'Outros transtornos não-inflamatórios da vagina',
      },
      {
        code: 'N90',
        name: 'Outros transtornos não-inflamatórios da vulva e do períneo',
      },
      {
        code: 'N91',
        name: 'Menstruação ausente, escassa e pouco freqüente',
      },
      {
        code: 'N92',
        name: 'Menstruação excessiva, freqüente e irregular',
      },
      {
        code: 'N93',
        name: 'Outros sangramentos anormais do útero e da vagina',
      },
      {
        code: 'N94',
        name: 'Dor e outras afecções associadas com os órgãos genitais femininos e com o ciclo menstrual',
      },
      {
        code: 'N95',
        name: 'Transtornos da menopausa e da perimenopausa',
      },
      {
        code: 'N96',
        name: 'Abortamento habitual',
      },
      {
        code: 'N97',
        name: 'Infertilidade feminina',
      },
      {
        code: 'N98',
        name: 'Complicações associadas à fecundação artificial',
      },
      {
        code: 'N99',
        name: 'Transtornos do trato geniturinário pós-procedimentos não classificados em outra parte',
      },
      {
        code: 'O00',
        name: 'Gravidez ectópica',
      },
      {
        code: 'O01',
        name: 'Mola hidatiforme',
      },
      {
        code: 'O02',
        name: 'Outros produtos anormais da concepção',
      },
      {
        code: 'O03',
        name: 'Aborto espontâneo',
      },
      {
        code: 'O04',
        name: 'Aborto por razões médicas e legais',
      },
      {
        code: 'O05',
        name: 'Outros tipos de aborto',
      },
      {
        code: 'O06',
        name: 'Aborto não especificado',
      },
      {
        code: 'O07',
        name: 'Falha de tentativa de aborto',
      },
      {
        code: 'O08',
        name: 'Complicações conseqüentes a aborto e gravidez ectópica ou molar',
      },
      {
        code: 'O10',
        name: 'Hipertensão pré-existente complicando a gravidez, o parto e o puerpério',
      },
      {
        code: 'O11',
        name: 'Distúrbio hipertensivo pré-existente com proteinúria superposta',
      },
      {
        code: 'O12',
        name: 'Edema e proteinúria gestacionais [induzidos pela gravidez], sem hipertensão',
      },
      {
        code: 'O13',
        name: 'Hipertensão gestacional [induzida pela gravidez] sem proteinúria significativa',
      },
      {
        code: 'O14',
        name: 'Hipertensão gestacional [induzida pela gravidez] com proteinúria significativa',
      },
      {
        code: 'O15',
        name: 'Eclâmpsia',
      },
      {
        code: 'O16',
        name: 'Hipertensão materna não especificada',
      },
      {
        code: 'O20',
        name: 'Hemorragia do início da gravidez',
      },
      {
        code: 'O21',
        name: 'Vômitos excessivos na gravidez',
      },
      {
        code: 'O22',
        name: 'Complicações venosas na gravidez',
      },
      {
        code: 'O23',
        name: 'Infecções do trato geniturinário na gravidez',
      },
      {
        code: 'O24',
        name: 'Diabetes mellitus na gravidez',
      },
      {
        code: 'O25',
        name: 'Desnutrição na gravidez',
      },
      {
        code: 'O26',
        name: 'Assistência materna por outras complicações ligadas predominantemente à gravidez',
      },
      {
        code: 'O28',
        name: 'Achados anormais do rastreamento [screening] antenatal da mãe',
      },
      {
        code: 'O29',
        name: 'Complicações de anestesia administrada durante a gravidez',
      },
      {
        code: 'O30',
        name: 'Gestação múltipla',
      },
      {
        code: 'O31',
        name: 'Complicações específicas de gestação múltipla',
      },
      {
        code: 'O32',
        name: 'Assistência prestada à mãe por motivo de apresentação anormal, conhecida ou suspeitada, do feto',
      },
      {
        code: 'O33',
        name: 'Assistência prestada à mãe por uma desproporção conhecida ou suspeita',
      },
      {
        code: 'O34',
        name: 'Assistência prestada à mãe por anormalidade, conhecida ou suspeita, dos órgãos pélvicos maternos',
      },
      {
        code: 'O35',
        name: 'Assistência prestada à mãe por anormalidade e lesão fetais, conhecidas ou suspeitadas',
      },
      {
        code: 'O36',
        name: 'Assistência prestada à mãe por outros problemas fetais conhecidos ou suspeitados',
      },
      {
        code: 'O40',
        name: 'Polihidrâmnio',
      },
      {
        code: 'O41',
        name: 'Outros transtornos das membranas e do líquido amniótico',
      },
      {
        code: 'O42',
        name: 'Ruptura prematura de membranas',
      },
      {
        code: 'O43',
        name: 'Transtornos da placenta',
      },
      {
        code: 'O44',
        name: 'Placenta prévia',
      },
      {
        code: 'O45',
        name: 'Descolamento prematuro da placenta [abruptio placentae]',
      },
      {
        code: 'O46',
        name: 'Hemorragia anteparto não classificada em outra parte',
      },
      {
        code: 'O47',
        name: 'Falso trabalho de parto',
      },
      {
        code: 'O48',
        name: 'Gravidez prolongada',
      },
      {
        code: 'O60',
        name: 'Trabalho de parto pré-termo',
      },
      {
        code: 'O61',
        name: 'Falha na indução do trabalho de parto',
      },
      {
        code: 'O62',
        name: 'Anormalidades da contração uterina',
      },
      {
        code: 'O63',
        name: 'Trabalho de parto prolongado',
      },
      {
        code: 'O64',
        name: 'Obstrução do trabalho de parto devida à má-posição ou má-apresentação do feto',
      },
      {
        code: 'O65',
        name: 'Obstrução do trabalho de parto devida a anormalidade pélvica da mãe',
      },
      {
        code: 'O66',
        name: 'Outras formas de obstrução do trabalho de parto',
      },
      {
        code: 'O67',
        name: 'Trabalho de parto e parto complicados por hemorragia intraparto não classificados em outra parte',
      },
      {
        code: 'O68',
        name: 'Trabalho de parto e parto complicados por sofrimento fetal',
      },
      {
        code: 'O69',
        name: 'Trabalho de parto e parto complicados por anormalidade do cordão umbilical',
      },
      {
        code: 'O70',
        name: 'Laceração do períneo durante o parto',
      },
      {
        code: 'O71',
        name: 'Outros traumatismos obstétricos',
      },
      {
        code: 'O72',
        name: 'Hemorragia pós-parto',
      },
      {
        code: 'O73',
        name: 'Retenção da placenta e das membranas, sem hemorragias',
      },
      {
        code: 'O74',
        name: 'Complicações de anestesia durante o trabalho de parto e o parto',
      },
      {
        code: 'O75',
        name: 'Outras complicações do trabalho de parto e do parto não classificadas em outra parte',
      },
      {
        code: 'O80',
        name: 'Parto único espontâneo',
      },
      {
        code: 'O81',
        name: 'Parto único por fórceps ou vácuo-extrator',
      },
      {
        code: 'O82',
        name: 'Parto único por cesariana',
      },
      {
        code: 'O83',
        name: 'Outros tipos de parto único assistido',
      },
      {
        code: 'O84',
        name: 'Parto múltiplo',
      },
      {
        code: 'O85',
        name: 'Infecção puerperal',
      },
      {
        code: 'O86',
        name: 'Outras infecções puerperais',
      },
      {
        code: 'O87',
        name: 'Complicações venosas no puerpério',
      },
      {
        code: 'O88',
        name: 'Embolia de origem obstétrica',
      },
      {
        code: 'O89',
        name: 'Complicações da anestesia administrada durante o puerpério',
      },
      {
        code: 'O90',
        name: 'Complicações do puerpério não classificadas em outra parte',
      },
      {
        code: 'O91',
        name: 'Infecções mamárias associadas ao parto',
      },
      {
        code: 'O92',
        name: 'Outras afecções da mama e da lactação associadas ao parto',
      },
      {
        code: 'O94',
        name: 'Seqüelas de complicações da gravidez, parto e puerpério',
      },
      {
        code: 'O95',
        name: 'Morte obstétrica de causa não especificada',
      },
      {
        code: 'O96',
        name: 'Morte, por qualquer causa obstétrica, que ocorre mais de 42 dias, mas menos de 1 ano, após o parto',
      },
      {
        code: 'O97',
        name: 'Morte por seqüelas de causas obstétricas diretas',
      },
      {
        code: 'O98',
        name: 'Doenças infecciosas e parasitárias maternas classificáveis em outra parte mas que compliquem a gravidez, o parto e o puerpério',
      },
      {
        code: 'O99',
        name: 'Outras doenças da mãe, classificadas em outra parte, mas que complicam a gravidez o parto e o puerpério',
      },
      {
        code: 'P00',
        name: 'Feto e recém-nascido afetados por afecções maternas, não obrigatoriamente relacionadas com a gravidez atual',
      },
      {
        code: 'P01',
        name: 'Feto e recém-nascido afetados por complicações maternas da gravidez',
      },
      {
        code: 'P02',
        name: 'Feto e recém-nascido afetados por complicações da placenta, do cordão umbilical e das membranas',
      },
      {
        code: 'P03',
        name: 'Feto e recém-nascido afetados por outras complicações do trabalho de parto e do parto',
      },
      {
        code: 'P04',
        name: 'Feto e recém-nascido afetados por influências nocivas transmitidas ao feto via placenta ou leite materno',
      },
      {
        code: 'P05',
        name: 'Crescimento fetal retardado e desnutrição fetal',
      },
      {
        code: 'P07',
        name: 'Transtornos relacionados com a gestação de curta duração e peso baixo ao nascer não classificados em outra parte',
      },
      {
        code: 'P08',
        name: 'Transtornos relacionados com a gestação prolongada e peso elevado ao nascer',
      },
      {
        code: 'P10',
        name: 'Laceração intracraniana e hemorragia devidas a traumatismo de parto',
      },
      {
        code: 'P11',
        name: 'Outros traumatismos de parto do sistema nervoso central',
      },
      {
        code: 'P12',
        name: 'Lesão do couro cabeludo devida a traumatismo de parto',
      },
      {
        code: 'P13',
        name: 'Lesões do esqueleto devidas a traumatismo de parto',
      },
      {
        code: 'P14',
        name: 'Lesões ao nascer do sistema nervoso periférico',
      },
      {
        code: 'P15',
        name: 'Outros traumatismos de parto',
      },
      {
        code: 'P20',
        name: 'Hipóxia intra-uterina',
      },
      {
        code: 'P21',
        name: 'Asfixia ao nascer',
      },
      {
        code: 'P22',
        name: 'Desconforto (angústia) respiratório(a) do recém-nascido',
      },
      {
        code: 'P23',
        name: 'Pneumonia congênita',
      },
      {
        code: 'P24',
        name: 'Síndrome de aspiração neonatal',
      },
      {
        code: 'P25',
        name: 'Enfisema intersticial e afecções correlatas originadas no período perinatal',
      },
      {
        code: 'P26',
        name: 'Hemorragia pulmonar originada no período perinatal',
      },
      {
        code: 'P27',
        name: 'Doença respiratória crônica originada no período perinatal',
      },
      {
        code: 'P28',
        name: 'Outras afecções respiratórias originadas no período perinatal',
      },
      {
        code: 'P29',
        name: 'Transtornos cardiovasculares originados no período perinatal',
      },
      {
        code: 'P35',
        name: 'Doenças virais congênitas',
      },
      {
        code: 'P36',
        name: 'Septicemia bacteriana do recém-nascido',
      },
      {
        code: 'P37',
        name: 'Outras doenças infecciosas e parasitárias congênitas',
      },
      {
        code: 'P38',
        name: 'Onfalite do recém-nascido com ou sem hemorragia leve',
      },
      {
        code: 'P39',
        name: 'Outras infecções específicas do período perinatal',
      },
      {
        code: 'P50',
        name: 'Perda sangüínea fetal',
      },
      {
        code: 'P51',
        name: 'Hemorragia umbilical do recém-nascido',
      },
      {
        code: 'P52',
        name: 'Hemorragia intracraniana não-traumática do feto e do recém-nascido',
      },
      {
        code: 'P53',
        name: 'Doença hemorrágica do feto e do recém-nascido',
      },
      {
        code: 'P54',
        name: 'Outras hemorragias neonatais',
      },
      {
        code: 'P55',
        name: 'Doença hemolítica do feto e do recém-nascido',
      },
      {
        code: 'P56',
        name: 'Hidropsia fetal devida a doença hemolítica',
      },
      {
        code: 'P57',
        name: 'Kernicterus',
      },
      {
        code: 'P58',
        name: 'Icterícia neonatal devida a outras hemólises excessivas',
      },
      {
        code: 'P59',
        name: 'Icterícia neonatal devida a outras causas e às não especificadas',
      },
      {
        code: 'P60',
        name: 'Coagulação intravascular disseminada do feto e do recém-nascido',
      },
      {
        code: 'P61',
        name: 'Outros transtornos hematológicos perinatais',
      },
      {
        code: 'P70',
        name: 'Transtornos transitórios do metabolismo dos carboidratos específicos do feto e do recém-nascido',
      },
      {
        code: 'P71',
        name: 'Transtornos transitórios do metabolismo do cálcio e do magnésio do período neonatal',
      },
      {
        code: 'P72',
        name: 'Outros transtornos endócrinos transitórios do período neonatal',
      },
      {
        code: 'P74',
        name: 'Outros distúrbios eletrolíticos e metabólicos transitórios do período neonatal',
      },
      {
        code: 'P75',
        name: 'Íleo meconial',
      },
      {
        code: 'P76',
        name: 'Outras obstruções intestinais do recém-nascido',
      },
      {
        code: 'P77',
        name: 'Enterocolite necrotizante do feto e do recém-nascido',
      },
      {
        code: 'P78',
        name: 'Outros transtornos do aparelho digestivo do período perinatal',
      },
      {
        code: 'P80',
        name: 'Hipotermia do recém-nascido',
      },
      {
        code: 'P81',
        name: 'Outros distúrbios da regulação térmica do recém-nascido',
      },
      {
        code: 'P83',
        name: 'Outras afecções comprometendo o tegumento específicas do feto e do recém-nascido',
      },
      {
        code: 'P90',
        name: 'Convulsões do recém-nascido',
      },
      {
        code: 'P91',
        name: 'Outros distúrbios da função cerebral do recém-nascido',
      },
      {
        code: 'P92',
        name: 'Problemas de alimentação do recém-nascido',
      },
      {
        code: 'P93',
        name: 'Reações e intoxicações devidas a drogas administradas ao feto e ao recém-nascido',
      },
      {
        code: 'P94',
        name: 'Transtornos do tônus muscular do recém-nascido',
      },
      {
        code: 'P95',
        name: 'Morte fetal de causa não especificada',
      },
      {
        code: 'P96',
        name: 'Outras afecções originadas no período perinatal',
      },
      {
        code: 'Q00',
        name: 'Anencefalia e malformações similares',
      },
      {
        code: 'Q01',
        name: 'Encefalocele',
      },
      {
        code: 'Q02',
        name: 'Microcefalia',
      },
      {
        code: 'Q03',
        name: 'Hidrocefalia congênita',
      },
      {
        code: 'Q04',
        name: 'Outras malformações congênitas do cérebro',
      },
      {
        code: 'Q05',
        name: 'Espinha bífida',
      },
      {
        code: 'Q06',
        name: 'Outras malformações congênitas da medula espinhal',
      },
      {
        code: 'Q07',
        name: 'Outras malformações congênitas do sistema nervoso',
      },
      {
        code: 'Q10',
        name: 'Malformações congênitas das pálpebras, do aparelho lacrimal e da órbita',
      },
      {
        code: 'Q11',
        name: 'Anoftalmia, microftalmia e macroftalmia',
      },
      {
        code: 'Q12',
        name: 'Malformações congênitas do cristalino',
      },
      {
        code: 'Q13',
        name: 'Malformações congênitas da câmara anterior do olho',
      },
      {
        code: 'Q14',
        name: 'Malformações congênitas da câmara posterior do olho',
      },
      {
        code: 'Q15',
        name: 'Outras malformações congênitas do olho',
      },
      {
        code: 'Q16',
        name: 'Malformações congênitas do ouvido causando comprometimento da audição',
      },
      {
        code: 'Q17',
        name: 'Outras malformações congênitas da orelha',
      },
      {
        code: 'Q18',
        name: 'Outras malformações congênitas da face e do pescoço',
      },
      {
        code: 'Q20',
        name: 'Malformações congênitas das câmaras e das comunicações cardíacas',
      },
      {
        code: 'Q21',
        name: 'Malformações congênitas dos septos cardíacos',
      },
      {
        code: 'Q22',
        name: 'Malformações congênitas das valvas pulmonar e tricúspide',
      },
      {
        code: 'Q23',
        name: 'Malformações congênitas das valvas aórtica e mitral',
      },
      {
        code: 'Q24',
        name: 'Outras malformações congênitas do coração',
      },
      {
        code: 'Q25',
        name: 'Malformações congênitas das grandes artérias',
      },
      {
        code: 'Q26',
        name: 'Malformações congênitas das grandes veias',
      },
      {
        code: 'Q27',
        name: 'Outras malformações congênitas do sistema vascular periférico',
      },
      {
        code: 'Q28',
        name: 'Outras malformações congênitas do aparelho circulatório',
      },
      {
        code: 'Q30',
        name: 'Malformação congênita do nariz',
      },
      {
        code: 'Q31',
        name: 'Malformações congênitas da laringe',
      },
      {
        code: 'Q32',
        name: 'Malformações congênitas da traquéia e dos brônquios',
      },
      {
        code: 'Q33',
        name: 'Malformações congênitas do pulmão',
      },
      {
        code: 'Q34',
        name: 'Outras malformações congênitas do aparelho respiratório',
      },
      {
        code: 'Q35',
        name: 'Fenda palatina',
      },
      {
        code: 'Q36',
        name: 'Fenda labial',
      },
      {
        code: 'Q37',
        name: 'Fenda labial com fenda palatina',
      },
      {
        code: 'Q38',
        name: 'Outras malformações congênitas da língua, da boca e da faringe',
      },
      {
        code: 'Q39',
        name: 'Malformações congênitas do esôfago',
      },
      {
        code: 'Q40',
        name: 'Outras malformações congênitas do trato digestivo superior',
      },
      {
        code: 'Q41',
        name: 'Ausência, atresia e estenose congênita do intestino delgado',
      },
      {
        code: 'Q42',
        name: 'Ausência, atresia e estenose congênita do cólon',
      },
      {
        code: 'Q43',
        name: 'Outras malformações congênitas do intestino',
      },
      {
        code: 'Q44',
        name: 'Malformações congênitas da vesícula biliar, das vias biliares e do fígado',
      },
      {
        code: 'Q45',
        name: 'Outras malformações congênitas do aparelho digestivo',
      },
      {
        code: 'Q50',
        name: 'Malformações congênitas dos ovários, das trompas de Falópio e dos ligamentos largos',
      },
      {
        code: 'Q51',
        name: 'Malformações congênitas do útero e do colo do útero',
      },
      {
        code: 'Q52',
        name: 'Outras malformações congênitas dos órgãos genitais femininos',
      },
      {
        code: 'Q53',
        name: 'Testículo não-descido',
      },
      {
        code: 'Q54',
        name: 'Hipospádias',
      },
      {
        code: 'Q55',
        name: 'Outras malformações congênitas dos órgãos genitais masculinos',
      },
      {
        code: 'Q56',
        name: 'Sexo indeterminado e pseudo-hermafroditismo',
      },
      {
        code: 'Q60',
        name: 'Agenesia renal e outros defeitos de redução do rim',
      },
      {
        code: 'Q61',
        name: 'Doenças císticas do rim',
      },
      {
        code: 'Q62',
        name: 'Anomalias congênitas obstrutivas da pelve renal e malformações congênitas do ureter',
      },
      {
        code: 'Q63',
        name: 'Outras malformações congênitas do rim',
      },
      {
        code: 'Q64',
        name: 'Outras malformações congênitas do aparelho urinário',
      },
      {
        code: 'Q65',
        name: 'Malformações congênitas do quadril',
      },
      {
        code: 'Q66',
        name: 'Deformidades congênitas do pé',
      },
      {
        code: 'Q67',
        name: 'Deformidades osteomusculares congênitas da cabeça, da face, da coluna e do tórax',
      },
      {
        code: 'Q68',
        name: 'Outras deformidades osteomusculares congênitas',
      },
      {
        code: 'Q69',
        name: 'Polidactilia',
      },
      {
        code: 'Q70',
        name: 'Sindactilia',
      },
      {
        code: 'Q71',
        name: 'Defeitos, por redução, do membro superior',
      },
      {
        code: 'Q72',
        name: 'Defeitos, por redução, do membro inferior',
      },
      {
        code: 'Q73',
        name: 'Defeitos por redução de membro não especificado',
      },
      {
        code: 'Q74',
        name: 'Outras malformações congênitas dos membros',
      },
      {
        code: 'Q75',
        name: 'Outras malformações congênitas dos ossos do crânio e da face',
      },
      {
        code: 'Q76',
        name: 'Malformações congênitas da coluna vertebral e dos ossos do tórax',
      },
      {
        code: 'Q77',
        name: 'Osteocondrodisplasia com anomalias de crescimento dos ossos longos e da coluna vertebral',
      },
      {
        code: 'Q78',
        name: 'Outras osteocondrodisplasias',
      },
      {
        code: 'Q79',
        name: 'Malformações congênitas do sistema osteomuscular não classificadas em outra parte',
      },
      {
        code: 'Q80',
        name: 'Ictiose congênita',
      },
      {
        code: 'Q81',
        name: 'Epidermólise bolhosa',
      },
      {
        code: 'Q82',
        name: 'Outras malformações congênitas da pele',
      },
      {
        code: 'Q83',
        name: 'Malformações congênitas da mama',
      },
      {
        code: 'Q84',
        name: 'Outras malformações congênitas do tegumento',
      },
      {
        code: 'Q85',
        name: 'Facomatoses não classificadas em outra parte',
      },
      {
        code: 'Q86',
        name: 'Síndromes com malformações congênitas devidas a causas exógenas conhecidas, não classificadas em outra parte',
      },
      {
        code: 'Q87',
        name: 'Outras síndromes com malformações congênitas que acometem múltiplos sistemas',
      },
      {
        code: 'Q89',
        name: 'Outras malformações congênitas não classificadas em outra parte',
      },
      {
        code: 'Q90',
        name: 'Síndrome de Down',
      },
      {
        code: 'Q91',
        name: 'Síndrome de Edwards e síndrome de Patau',
      },
      {
        code: 'Q92',
        name: 'Outras trissomias e trissomias parciais dos autossomos, não classificadas em outra parte',
      },
      {
        code: 'Q93',
        name: 'Monossomias e deleções dos autossomos, não classificadas em outra parte',
      },
      {
        code: 'Q95',
        name: 'Rearranjos equilibrados e marcadores estruturais, não classificados em outra parte',
      },
      {
        code: 'Q96',
        name: 'Síndrome de Turner',
      },
      {
        code: 'Q97',
        name: 'Outras anomalias dos cromossomos sexuais, fenótipo feminino, não classificadas em outra parte',
      },
      {
        code: 'Q98',
        name: 'Outras anomalias dos cromossomos sexuais, fenótipo masculino, não classificadas em outra parte',
      },
      {
        code: 'Q99',
        name: 'Outras anomalias dos cromossomos, não classificadas em outra parte',
      },
      {
        code: 'R00',
        name: 'Anormalidades do batimento cardíaco',
      },
      {
        code: 'R01',
        name: 'Sopros e outros ruídos cardíacos',
      },
      {
        code: 'R02',
        name: 'Gangrena não classificada em outra parte',
      },
      {
        code: 'R03',
        name: 'Valor anormal da pressão arterial sem diagnóstico',
      },
      {
        code: 'R04',
        name: 'Hemorragia das vias respiratórias',
      },
      {
        code: 'R05',
        name: 'Tosse',
      },
      {
        code: 'R06',
        name: 'Anormalidades da respiração',
      },
      {
        code: 'R07',
        name: 'Dor de garganta e no peito',
      },
      {
        code: 'R09',
        name: 'Outros sintomas e sinais relativos aos aparelhos circulatório e respiratório',
      },
      {
        code: 'R10',
        name: 'Dor abdominal e pélvica',
      },
      {
        code: 'R11',
        name: 'Náusea e vômitos',
      },
      {
        code: 'R12',
        name: 'Pirose',
      },
      {
        code: 'R13',
        name: 'Disfagia',
      },
      {
        code: 'R14',
        name: 'Flatulência e afecções correlatas',
      },
      {
        code: 'R15',
        name: 'Incontinência fecal',
      },
      {
        code: 'R16',
        name: 'Hepatomegalia e esplenomegalia não classificadas em outra parte',
      },
      {
        code: 'R17',
        name: 'Icterícia não especificada',
      },
      {
        code: 'R18',
        name: 'Ascite',
      },
      {
        code: 'R19',
        name: 'Outros sintomas e sinais relativos ao aparelho digestivo e ao abdome',
      },
      {
        code: 'R20',
        name: 'Distúrbios da sensibilidade cutânea',
      },
      {
        code: 'R21',
        name: 'Eritema e outras erupções cutâneas não especificadas',
      },
      {
        code: 'R22',
        name: 'Tumefação, massa ou tumoração localizadas da pele e do tecido subcutâneo',
      },
      {
        code: 'R23',
        name: 'Outras alterações cutâneas',
      },
      {
        code: 'R25',
        name: 'Movimentos involuntários anormais',
      },
      {
        code: 'R26',
        name: 'Anormalidades da marcha e da mobilidade',
      },
      {
        code: 'R27',
        name: 'Outros distúrbios da coordenação',
      },
      {
        code: 'R29',
        name: 'Outros sintomas e sinais relativos aos sistemas nervoso e osteomuscular',
      },
      {
        code: 'R30',
        name: 'Dor associada à micção',
      },
      {
        code: 'R31',
        name: 'Hematúria não especificada',
      },
      {
        code: 'R32',
        name: 'Incontinência urinária não especificada',
      },
      {
        code: 'R33',
        name: 'Retenção urinária',
      },
      {
        code: 'R34',
        name: 'Anúria e oligúria',
      },
      {
        code: 'R35',
        name: 'Poliúria',
      },
      {
        code: 'R36',
        name: 'Secreção uretral',
      },
      {
        code: 'R39',
        name: 'Outros sintomas e sinais relativos ao aparelho urinário',
      },
      {
        code: 'R40',
        name: 'Sonolência, estupor e coma',
      },
      {
        code: 'R41',
        name: 'Outros sintomas e sinais relativos à função cognitiva e à consciência',
      },
      {
        code: 'R42',
        name: 'Tontura e instabilidade',
      },
      {
        code: 'R43',
        name: 'Distúrbios do olfato e do paladar',
      },
      {
        code: 'R44',
        name: 'Outros sintomas e sinais relativos às sensações e às percepções gerais',
      },
      {
        code: 'R45',
        name: 'Sintomas e sinais relativos ao estado emocional',
      },
      {
        code: 'R46',
        name: 'Sintomas e sinais relativos à aparência e ao comportamento',
      },
      {
        code: 'R47',
        name: 'Distúrbios da fala não classificados em outra parte',
      },
      {
        code: 'R48',
        name: 'Dislexia e outras disfunções simbólicas, não classificadas em outra parte',
      },
      {
        code: 'R49',
        name: 'Distúrbios da voz',
      },
      {
        code: 'R50',
        name: 'Febre de origem desconhecida e de outras origens',
      },
      {
        code: 'R51',
        name: 'Cefaléia',
      },
      {
        code: 'R52',
        name: 'Dor não classificada em outra parte',
      },
      {
        code: 'R53',
        name: 'Mal estar, fadiga',
      },
      {
        code: 'R54',
        name: 'Senilidade',
      },
      {
        code: 'R55',
        name: 'Síncope e colapso',
      },
      {
        code: 'R56',
        name: 'Convulsões, não classificadas em outra parte',
      },
      {
        code: 'R57',
        name: 'Choque não classificado em outra parte',
      },
      {
        code: 'R58',
        name: 'Hemorragia não classificada em outra parte',
      },
      {
        code: 'R59',
        name: 'Aumento de volume dos gânglios linfáticos',
      },
      {
        code: 'R60',
        name: 'Edema não classificado em outra parte',
      },
      {
        code: 'R61',
        name: 'Hiperidrose',
      },
      {
        code: 'R62',
        name: 'Retardo do desenvolvimento fisiológico normal',
      },
      {
        code: 'R63',
        name: 'Sintomas e sinais relativos à ingestão de alimentos e líquidos',
      },
      {
        code: 'R64',
        name: 'Caquexia',
      },
      {
        code: 'R68',
        name: 'Outros sintomas e sinais gerais',
      },
      {
        code: 'R69',
        name: 'Causas desconhecidas e não especificadas de morbidade',
      },
      {
        code: 'R70',
        name: 'Velocidade de hemossedimentação elevada e outras anormalidades da viscosidade plasmática',
      },
      {
        code: 'R71',
        name: 'Anormalidade das hemácias',
      },
      {
        code: 'R72',
        name: 'Anormalidade dos leucócitos não classificada em outra parte',
      },
      {
        code: 'R73',
        name: 'Aumento da glicemia',
      },
      {
        code: 'R74',
        name: 'Anormalidades dos níveis de enzimas séricas',
      },
      {
        code: 'R75',
        name: 'Evidência laboratorial do vírus da imunodeficiência humana [HIV]',
      },
      {
        code: 'R76',
        name: 'Outros achados imunológicos anormais no soro',
      },
      {
        code: 'R77',
        name: 'Outras anormalidades das proteínas plasmáticas',
      },
      {
        code: 'R78',
        name: 'Presença de drogas e de outras substâncias normalmente não encontradas no sangue',
      },
      {
        code: 'R79',
        name: 'Outros achados anormais de exames químicos do sangue',
      },
      {
        code: 'R80',
        name: 'Proteinúria isolada',
      },
      {
        code: 'R81',
        name: 'Glicosúria',
      },
      {
        code: 'R82',
        name: 'Outros achados anormais na urina',
      },
      {
        code: 'R83',
        name: 'Achados anormais no líquido cefalorraquidiano',
      },
      {
        code: 'R84',
        name: 'Achados anormais de material proveniente dos órgãos respiratórios e do tórax',
      },
      {
        code: 'R85',
        name: 'Achados anormais de material proveniente dos órgãos digestivos e da cavidade abdominal',
      },
      {
        code: 'R86',
        name: 'Achados anormais de material proveniente dos órgãos genitais masculinos',
      },
      {
        code: 'R87',
        name: 'Achados anormais de material proveniente dos órgãos genitais femininos',
      },
      {
        code: 'R89',
        name: 'Achados anormais de material proveniente de outros órgãos, aparelhos, sistemas e tecidos',
      },
      {
        code: 'R90',
        name: 'Resultados anormais de exames para diagnóstico por imagem do sistema nervoso central',
      },
      {
        code: 'R91',
        name: 'Achados anormais, de exames para diagnóstico por imagem, do pulmão',
      },
      {
        code: 'R92',
        name: 'Achados anormais, de exames para diagnóstico por imagem, da mama',
      },
      {
        code: 'R93',
        name: 'Achados anormais de exames para diagnóstico por imagem de outras estruturas do corpo',
      },
      {
        code: 'R94',
        name: 'Resultados anormais de estudos de função',
      },
      {
        code: 'R95',
        name: 'Síndrome da morte súbita na infância',
      },
      {
        code: 'R96',
        name: 'Outras mortes súbitas de causa desconhecida',
      },
      {
        code: 'R98',
        name: 'Morte sem assistência',
      },
      {
        code: 'R99',
        name: 'Outras causas mal definidas e as não especificadas de mortalidade',
      },
      {
        code: 'S00',
        name: 'Traumatismo superficial da cabeça',
      },
      {
        code: 'S01',
        name: 'Ferimento da cabeça',
      },
      {
        code: 'S02',
        name: 'Fratura do crânio e dos ossos da face',
      },
      {
        code: 'S03',
        name: 'Luxação, entorse ou distensão das articulações e dos ligamentos da cabeça',
      },
      {
        code: 'S04',
        name: 'Traumatismo dos nervos cranianos',
      },
      {
        code: 'S05',
        name: 'Traumatismo do olho e da órbita ocular',
      },
      {
        code: 'S06',
        name: 'Traumatismo intracraniano',
      },
      {
        code: 'S07',
        name: 'Lesões por esmagamento da cabeça',
      },
      {
        code: 'S08',
        name: 'Amputação traumática de parte da cabeça',
      },
      {
        code: 'S09',
        name: 'Outros traumatismos da cabeça e os não especificados',
      },
      {
        code: 'S10',
        name: 'Traumatismo superficial do pescoço',
      },
      {
        code: 'S11',
        name: 'Ferimento do pescoço',
      },
      {
        code: 'S12',
        name: 'Fratura do pescoço',
      },
      {
        code: 'S13',
        name: 'Luxação, entorse ou distensão das articulações e dos ligamentos do pescoço',
      },
      {
        code: 'S14',
        name: 'Traumatismo de nervos e da medula espinhal ao nível cervical',
      },
      {
        code: 'S15',
        name: 'Traumatismo dos vasos sangüíneos ao nível do pescoço',
      },
      {
        code: 'S16',
        name: 'Traumatismo de tendões e de músculos do pescoço',
      },
      {
        code: 'S17',
        name: 'Lesões por esmagamento do pescoço',
      },
      {
        code: 'S18',
        name: 'Amputação traumática ao nível do pescoço',
      },
      {
        code: 'S19',
        name: 'Outros traumatismos do pescoço e os não especificados',
      },
      {
        code: 'S20',
        name: 'Traumatismo superficial do tórax',
      },
      {
        code: 'S21',
        name: 'Ferimento do tórax',
      },
      {
        code: 'S22',
        name: 'Fratura de costela(s), esterno e coluna torácica',
      },
      {
        code: 'S23',
        name: 'Luxação, entorse e distensão de articulações e dos ligamentos do tórax',
      },
      {
        code: 'S24',
        name: 'Traumatismos de nervos e da medula espinhal ao nível do tórax',
      },
      {
        code: 'S25',
        name: 'Traumatismo de vasos sangüíneos do tórax',
      },
      {
        code: 'S26',
        name: 'Traumatismo do coração',
      },
      {
        code: 'S27',
        name: 'Traumatismo de outros órgãos intratorácicos e dos não especificados',
      },
      {
        code: 'S28',
        name: 'Lesão por esmagamento do tórax e amputação traumática de parte do tórax',
      },
      {
        code: 'S29',
        name: 'Outros traumatismos do tórax e os não especificados',
      },
      {
        code: 'S30',
        name: 'Traumatismo superficial do abdome, do dorso e da pelve',
      },
      {
        code: 'S31',
        name: 'Ferimento do abdome, do dorso e da pelve',
      },
      {
        code: 'S32',
        name: 'Fratura da coluna lombar e da pelve',
      },
      {
        code: 'S33',
        name: 'Luxação, entorse ou distensão das articulações e dos ligamentos da coluna lombar e da pelve',
      },
      {
        code: 'S34',
        name: 'Traumatismo dos nervos e da medula lombar ao nível do abdome, do dorso e da pelve',
      },
      {
        code: 'S35',
        name: 'Traumatismo de vasos sangüíneos ao nível do abdome, do dorso e da pelve',
      },
      {
        code: 'S36',
        name: 'Traumatismo de órgãos intra-abdominais',
      },
      {
        code: 'S37',
        name: 'Traumatismo do aparelho urinário e de órgãos pélvicos',
      },
      {
        code: 'S38',
        name: 'Lesão por esmagamento e amputação traumática de parte do abdome, do dorso e da pelve',
      },
      {
        code: 'S39',
        name: 'Outros traumatismos e os não especificados do abdome, do dorso e da pelve',
      },
      {
        code: 'S40',
        name: 'Traumatismo superficial do ombro e do braço',
      },
      {
        code: 'S41',
        name: 'Ferimento do ombro e do braço',
      },
      {
        code: 'S42',
        name: 'Fratura do ombro e do braço',
      },
      {
        code: 'S43',
        name: 'Luxação, entorse e distensão das articulações e dos ligamentos da cintura escapular',
      },
      {
        code: 'S44',
        name: 'Traumatismo de nervos ao nível do ombro e do braço',
      },
      {
        code: 'S45',
        name: 'Traumatismo dos vasos sangüíneos ao nível do ombro e do braço',
      },
      {
        code: 'S46',
        name: 'Traumatismo de tendão e músculo ao nível do ombro e do braço',
      },
      {
        code: 'S47',
        name: 'Lesão por esmagamento do ombro e do braço',
      },
      {
        code: 'S48',
        name: 'Amputação traumática do ombro e do braço',
      },
      {
        code: 'S49',
        name: 'Outros traumatismos e os não especificados do ombro e do braço',
      },
      {
        code: 'S50',
        name: 'Traumatismo superficial do cotovelo e do antebraço',
      },
      {
        code: 'S51',
        name: 'Ferimento do antebraço',
      },
      {
        code: 'S52',
        name: 'Fratura do antebraço',
      },
      {
        code: 'S53',
        name: 'Luxação, entorse e distensão das articulações e dos ligamentos do cotovelo',
      },
      {
        code: 'S54',
        name: 'Traumatismo de nervos ao nível do antebraço',
      },
      {
        code: 'S55',
        name: 'Traumatismo de vasos sangüíneos ao nível do antebraço',
      },
      {
        code: 'S56',
        name: 'Traumatismo do músculo e tendão ao nível do antebraço',
      },
      {
        code: 'S57',
        name: 'Lesão por esmagamento do antebraço',
      },
      {
        code: 'S58',
        name: 'Amputação traumática do cotovelo e do antebraço',
      },
      {
        code: 'S59',
        name: 'Outros traumatismos do antebraço e os não especificados',
      },
      {
        code: 'S60',
        name: 'Traumatismo superficial do punho e da mão',
      },
      {
        code: 'S61',
        name: 'Ferimento do punho e da mão',
      },
      {
        code: 'S62',
        name: 'Fratura ao nível do punho e da mão',
      },
      {
        code: 'S63',
        name: 'Luxação, entorse e distensão das articulações e dos ligamentos ao nível do punho e da mão',
      },
      {
        code: 'S64',
        name: 'Traumatismo de nervos ao nível do punho e da mão',
      },
      {
        code: 'S65',
        name: 'Traumatismo de vasos sangüíneos ao nível do punho e da mão',
      },
      {
        code: 'S66',
        name: 'Traumatismo de músculo e tendão ao nível do punho e da mão',
      },
      {
        code: 'S67',
        name: 'Lesão por esmagamento do punho e da mão',
      },
      {
        code: 'S68',
        name: 'Amputação traumática ao nível do punho e da mão',
      },
      {
        code: 'S69',
        name: 'Outros traumatismos e os não especificados do punho e da mão',
      },
      {
        code: 'S70',
        name: 'Traumatismo superficial do quadril e da coxa',
      },
      {
        code: 'S71',
        name: 'Ferimento do quadril e da coxa',
      },
      {
        code: 'S72',
        name: 'Fratura do fêmur',
      },
      {
        code: 'S73',
        name: 'Luxação, entorse e distensão da articulação e dos ligamentos do quadril',
      },
      {
        code: 'S74',
        name: 'Traumatismo de nervos ao nível do quadril e da coxa',
      },
      {
        code: 'S75',
        name: 'Traumatismo de vasos sangüíneos ao nível do quadril e da coxa',
      },
      {
        code: 'S76',
        name: 'Traumatismo de músculo e de tendão ao nível do quadril e da coxa',
      },
      {
        code: 'S77',
        name: 'Lesão por esmagamento do quadril e da coxa',
      },
      {
        code: 'S78',
        name: 'Amputação traumática do quadril e da coxa',
      },
      {
        code: 'S79',
        name: 'Outros traumatismos e os não especificados do quadril e da coxa',
      },
      {
        code: 'S80',
        name: 'Traumatismo superficial da perna',
      },
      {
        code: 'S81',
        name: 'Ferimento da perna',
      },
      {
        code: 'S82',
        name: 'Fratura da perna, incluindo tornozelo',
      },
      {
        code: 'S83',
        name: 'Luxação, entorse e distensão das articulações e dos ligamentos do joelho',
      },
      {
        code: 'S84',
        name: 'Traumatismo de nervos periféricos da perna',
      },
      {
        code: 'S85',
        name: 'Traumatismo de vasos sangüíneos da perna',
      },
      {
        code: 'S86',
        name: 'Traumatismos de músculo e de tendão ao nível da perna',
      },
      {
        code: 'S87',
        name: 'Traumatismo por esmagamento da perna',
      },
      {
        code: 'S88',
        name: 'Amputação traumática da perna',
      },
      {
        code: 'S89',
        name: 'Outros traumatismos e os não especificados da perna',
      },
      {
        code: 'S90',
        name: 'Traumatismo superficial do tornozelo e do pé',
      },
      {
        code: 'S91',
        name: 'Ferimentos do tornozelo e do pé',
      },
      {
        code: 'S92',
        name: 'Fratura do pé (exceto do tornozelo)',
      },
      {
        code: 'S93',
        name: 'Luxação, entorse e distensão das articulações e dos ligamentos ao nível do tornozelo e do pé',
      },
      {
        code: 'S94',
        name: 'Traumatismo dos nervos ao nível do tornozelo e do pé',
      },
      {
        code: 'S95',
        name: 'Traumatismo de vasos sangüíneos ao nível do tornozelo e do pé',
      },
      {
        code: 'S96',
        name: 'Traumatismos do músculo e tendão ao nível do tornozelo e do pé',
      },
      {
        code: 'S97',
        name: 'Lesão por esmagamento do tornozelo e do pé',
      },
      {
        code: 'S98',
        name: 'Amputação traumática do tornozelo e do pé',
      },
      {
        code: 'S99',
        name: 'Outros traumatismos e os não especificados do tornozelo e do pé',
      },
      {
        code: 'T00',
        name: 'Traumatismos superficiais envolvendo múltiplas regiões do corpo',
      },
      {
        code: 'T01',
        name: 'Ferimentos envolvendo múltiplas regiões do corpo',
      },
      {
        code: 'T02',
        name: 'Fraturas envolvendo múltiplas regiões do corpo',
      },
      {
        code: 'T03',
        name: 'Luxações, entorses e distensões envolvendo regiões múltiplas do corpo',
      },
      {
        code: 'T04',
        name: 'Traumatismos por esmagamento envolvendo múltiplas regiões do corpo',
      },
      {
        code: 'T05',
        name: 'Amputações traumáticas envolvendo múltiplas regiões do corpo',
      },
      {
        code: 'T06',
        name: 'Outros traumatismos envolvendo regiões múltiplas do corpo, não classificados em outra parte',
      },
      {
        code: 'T07',
        name: 'Traumatismos múltiplos não especificados',
      },
      {
        code: 'T08',
        name: 'Fratura da coluna, nível não especificado',
      },
      {
        code: 'T09',
        name: 'Outros traumatismos de coluna e tronco, nível não especificado',
      },
      {
        code: 'T10',
        name: 'Fratura do membro superior, nível não especificado',
      },
      {
        code: 'T11',
        name: 'Outros traumatismos de membro superior, nível não especificado',
      },
      {
        code: 'T12',
        name: 'Fratura do membro inferior, nível não especificado',
      },
      {
        code: 'T13',
        name: 'Outros traumatismos de membro inferior, nível não especificado',
      },
      {
        code: 'T14',
        name: 'Traumatismo de região não especificada do corpo',
      },
      {
        code: 'T15',
        name: 'Corpo estranho na parte externa do olho',
      },
      {
        code: 'T16',
        name: 'Corpo estranho no ouvido',
      },
      {
        code: 'T17',
        name: 'Corpo estranho no trato respiratório',
      },
      {
        code: 'T18',
        name: 'Corpo estranho no aparelho digestivo',
      },
      {
        code: 'T19',
        name: 'Corpo estranho no trato geniturinário',
      },
      {
        code: 'T20',
        name: 'Queimadura e corrosão da cabeça e pescoço',
      },
      {
        code: 'T21',
        name: 'Queimadura e corrosão do tronco',
      },
      {
        code: 'T22',
        name: 'Queimadura e corrosão do ombro e membro superior, exceto punho e mão',
      },
      {
        code: 'T23',
        name: 'Queimadura e corrosão do punho e da mão',
      },
      {
        code: 'T24',
        name: 'Queimadura e corrosão do quadril e membro inferior, exceto tornozelo e do pé',
      },
      {
        code: 'T25',
        name: 'Queimadura e corrosão do tornozelo e do pé',
      },
      {
        code: 'T26',
        name: 'Queimadura e corrosão limitadas ao olho e seus anexos',
      },
      {
        code: 'T27',
        name: 'Queimadura e corrosão do trato respiratório',
      },
      {
        code: 'T28',
        name: 'Queimadura e corrosão de outros órgãos internos',
      },
      {
        code: 'T29',
        name: 'Queimaduras e corrosões de múltiplas regiões do corpo',
      },
      {
        code: 'T30',
        name: 'Queimadura e corrosão, parte não especificada do corpo',
      },
      {
        code: 'T31',
        name: 'Queimaduras classificadas segundo a extensão da superfície corporal atingida',
      },
      {
        code: 'T32',
        name: 'Corrosões classificadas segundo a extensão da superfície corporal atingida',
      },
      {
        code: 'T33',
        name: 'Geladura superficial',
      },
      {
        code: 'T34',
        name: 'Geladura com necrose de tecidos',
      },
      {
        code: 'T35',
        name: 'Geladura de múltiplas partes do corpo e das não especificadas',
      },
      {
        code: 'T36',
        name: 'Intoxicação por antibióticos sistêmicos',
      },
      {
        code: 'T37',
        name: 'Intoxicação por outras substâncias antiinfecciosas ou antiparasitárias sistêmicas',
      },
      {
        code: 'T38',
        name: 'Intoxicação por hormônios, seus substitutos sintéticos e seus antagonistas não classificados em outra parte',
      },
      {
        code: 'T39',
        name: 'Intoxicação por analgésicos, antipiréticos e anti-reumáticos não-opiáceos',
      },
      {
        code: 'T40',
        name: 'Intoxicação por narcóticos e psicodislépticos [alucinógenos]',
      },
      {
        code: 'T41',
        name: 'Intoxicação por anestésicos e gases terapêuticos',
      },
      {
        code: 'T42',
        name: 'Intoxicação por antiepilépticos, sedativos-hipnóticos e antiparkinsonianos',
      },
      {
        code: 'T43',
        name: 'Intoxicação por drogas psicotrópicas não classificadas em outra parte',
      },
      {
        code: 'T44',
        name: 'Intoxicação por drogas que afetam principalmente o sistema nervoso autônomo',
      },
      {
        code: 'T45',
        name: 'Intoxicação por substâncias de ação essencialmente sistêmica e substâncias hematológicas, não classificadas em outra parte',
      },
      {
        code: 'T46',
        name: 'Intoxicação por substâncias que atuam primariamente sobre o aparelho circulatório',
      },
      {
        code: 'T47',
        name: 'Intoxicação por substâncias que atuam primariamente sobre o aparelho gastrointestinal',
      },
      {
        code: 'T48',
        name: 'Intoxicação por substâncias que atuam primariamente sobre os músculos lisos e esqueléticos e sobre o aparelho respiratório',
      },
      {
        code: 'T49',
        name: 'Intoxicação por substâncias de uso tópico que atuam primariamente sobre a pele e as mucosas e por medicamentos utilizados em oftalmologia, otorrinolaringologia e odontologia',
      },
      {
        code: 'T50',
        name: 'Intoxicação por diuréticos e outras drogas, medicamentos e substâncias biológicas e as não especificadas',
      },
      {
        code: 'T51',
        name: 'Efeito tóxico do álcool',
      },
      {
        code: 'T52',
        name: 'Efeito tóxico de solventes orgânicos',
      },
      {
        code: 'T53',
        name: 'Efeito tóxico de derivados halogênicos de hidrocarbonetos alifáticos e aromáticos',
      },
      {
        code: 'T54',
        name: 'Efeito tóxico de corrosivos',
      },
      {
        code: 'T55',
        name: 'Efeito tóxico de sabões e detergentes',
      },
      {
        code: 'T56',
        name: 'Efeito tóxico de metais',
      },
      {
        code: 'T57',
        name: 'Efeito tóxico de outras substâncias inorgânicas',
      },
      {
        code: 'T58',
        name: 'Efeito tóxico do monóxido de carbono',
      },
      {
        code: 'T59',
        name: 'Efeito tóxico de outros gases, fumaças e vapores',
      },
      {
        code: 'T60',
        name: 'Efeito tóxico de pesticidas',
      },
      {
        code: 'T61',
        name: 'Efeito tóxico de substâncias nocivas consumidas como fruto do mar',
      },
      {
        code: 'T62',
        name: 'Efeito tóxico de outras substâncias nocivas ingeridas como alimento',
      },
      {
        code: 'T63',
        name: 'Efeito tóxico de contato com animais venenosos',
      },
      {
        code: 'T64',
        name: 'Efeito tóxico da aflatoxina e de outras micotoxinas contaminantes de alimentos',
      },
      {
        code: 'T65',
        name: 'Efeito tóxico de outras substâncias e as não especificadas',
      },
      {
        code: 'T66',
        name: 'Efeitos não especificados de radiação',
      },
      {
        code: 'T67',
        name: 'Efeitos do calor e da luz',
      },
      {
        code: 'T68',
        name: 'Hipotermia',
      },
      {
        code: 'T69',
        name: 'Outros efeitos da temperatura reduzida',
      },
      {
        code: 'T70',
        name: 'Efeitos da pressão atmosférica e da pressão da água',
      },
      {
        code: 'T71',
        name: 'Asfixia',
      },
      {
        code: 'T73',
        name: 'Efeitos de outras privações',
      },
      {
        code: 'T74',
        name: 'Síndromes de maus tratos',
      },
      {
        code: 'T75',
        name: 'Efeitos de outras causas externas',
      },
      {
        code: 'T78',
        name: 'Efeitos adversos não classificados em outra parte',
      },
      {
        code: 'T79',
        name: 'Algumas complicações precoces dos traumatismos não classificadas em outra parte',
      },
      {
        code: 'T80',
        name: 'Complicações conseqüentes à infusão, transfusão ou injeção terapêutica',
      },
      {
        code: 'T81',
        name: 'Complicações de procedimentos não classificadas em outra parte',
      },
      {
        code: 'T82',
        name: 'Complicações de dispositivos protéticos, implantes e enxertos cardíacos e vasculares',
      },
      {
        code: 'T83',
        name: 'Complicações de dispositivos protéticos, implantes e enxertos geniturinários internos',
      },
      {
        code: 'T84',
        name: 'Complicações de dispositivos protéticos, implantes e enxertos ortopédicos internos',
      },
      {
        code: 'T85',
        name: 'Complicações de outros dispositivos protéticos, implantes e enxertos internos',
      },
      {
        code: 'T86',
        name: 'Falha e rejeição de órgãos e tecidos transplantados',
      },
      {
        code: 'T87',
        name: 'Complicações próprias de reimplante e amputação',
      },
      {
        code: 'T88',
        name: 'Outras complicações de cuidados médicos e cirúrgicos não classificadas em outra parte',
      },
      {
        code: 'T90',
        name: 'Seqüelas de traumatismo da cabeça',
      },
      {
        code: 'T91',
        name: 'Seqüelas de traumatismos do pescoço e do tronco',
      },
      {
        code: 'T92',
        name: 'Seqüelas de traumatismos do membro superior',
      },
      {
        code: 'T93',
        name: 'Seqüelas de traumatismos do membro inferior',
      },
      {
        code: 'T94',
        name: 'Seqüelas de traumatismos envolvendo múltiplas regiões do corpo e as não especificadas',
      },
      {
        code: 'T95',
        name: 'Seqüelas de queimaduras, corrosões e geladuras',
      },
      {
        code: 'T96',
        name: 'Seqüelas de intoxicação por drogas, medicamentos e substâncias biológicas',
      },
      {
        code: 'T97',
        name: 'Seqüelas de efeitos tóxicos de substâncias de origem predominantemente não-medicinal',
      },
      {
        code: 'T98',
        name: 'Seqüelas de outros efeitos de causas externas e dos não especificados',
      },
      {
        code: 'V01',
        name: 'Pedestre traumatizado em colisão com um veículo a pedal',
      },
      {
        code: 'V02',
        name: 'Pedestre traumatizado em colisão com um veículo a motor de duas ou três rodas',
      },
      {
        code: 'V03',
        name: 'Pedestre traumatizado em colisão com um automóvel [carro], pick up ou caminhonete',
      },
      {
        code: 'V04',
        name: 'Pedestre traumatizado em colisão com um veículo de transporte pesado ou com um ônibus',
      },
      {
        code: 'V05',
        name: 'Pedestre traumatizado em colisão com trem [comboio] ou um veículo ferroviário',
      },
      {
        code: 'V06',
        name: 'Pedestre traumatizado em colisão com outro veículo não-motorizado',
      },
      {
        code: 'V09',
        name: 'Pedestre traumatizado em outros acidentes de transporte e em acidentes de transporte não especificados',
      },
      {
        code: 'V10',
        name: 'Ciclista traumatizado em colisão com um pedestre ou um animal',
      },
      {
        code: 'V11',
        name: 'Ciclista traumatizado em colisão com outro veículo a pedal',
      },
      {
        code: 'V12',
        name: 'Ciclista traumatizado em colisão com um veículo a motor de duas ou três rodas',
      },
      {
        code: 'V13',
        name: 'Ciclista traumatizado em colisão com um automóvel, pick up ou caminhonete',
      },
      {
        code: 'V14',
        name: 'Ciclista traumatizado em colisão com um veículo de transporte pesado ou um ônibus',
      },
      {
        code: 'V15',
        name: 'Ciclista traumatizado em colisão com um trem ou um veículo ferroviário',
      },
      {
        code: 'V16',
        name: 'Ciclista traumatizado em colisão com outro veículo não-motorizado',
      },
      {
        code: 'V17',
        name: 'Ciclista traumatizado em colisão com um objeto fixo ou parado',
      },
      {
        code: 'V18',
        name: 'Ciclista traumatizado em um acidente de transporte sem colisão',
      },
      {
        code: 'V19',
        name: 'Ciclista traumatizado em outros acidentes de transporte e em acidentes de transporte não especificados',
      },
      {
        code: 'V20',
        name: 'Motociclista traumatizado em colisão com um pedestre ou um animal',
      },
      {
        code: 'V21',
        name: 'Motociclista traumatizado em colisão com um veículo a pedal',
      },
      {
        code: 'V22',
        name: 'Motociclista traumatizado em colisão com um veículo a motor de duas ou três rodas',
      },
      {
        code: 'V23',
        name: 'Motociclista traumatizado em colisão com um automóvel [carro], pick up ou caminhonete',
      },
      {
        code: 'V24',
        name: 'Motociclista traumatizado em colisão com um veículo de transporte pesado ou um ônibus',
      },
      {
        code: 'V25',
        name: 'Motociclista traumatizado em colisão com um trem ou um veículo ferroviário',
      },
      {
        code: 'V26',
        name: 'Motociclista traumatizado em colisão com outro veículo não-motorizado',
      },
      {
        code: 'V27',
        name: 'Motociclista traumatizado em colisão com um objeto fixo ou parado',
      },
      {
        code: 'V28',
        name: 'Motociclista traumatizado em um acidente de transporte sem colisão',
      },
      {
        code: 'V29',
        name: 'Motociclista traumatizado em outros acidentes de transporte e em acidentes de transporte não especificados',
      },
      {
        code: 'V30',
        name: 'Ocupante de um triciclo motorizado traumatizado em colisão com um pedestre ou um animal',
      },
      {
        code: 'V31',
        name: 'Ocupante de um triciclo motorizado traumatizado em colisão com um veículo a pedal',
      },
      {
        code: 'V32',
        name: 'Ocupante de um triciclo motorizado traumatizado em colisão com outro veículo a motor de duas ou três rodas',
      },
      {
        code: 'V33',
        name: 'Ocupante de um triciclo motorizado traumatizado em colisão com um automóvel, pick up ou caminhonete',
      },
      {
        code: 'V34',
        name: 'Ocupante de um triciclo motorizado traumatizado em colisão com um veículo de transporte pesado ou um ônibus',
      },
      {
        code: 'V35',
        name: 'Ocupante de um triciclo motorizado traumatizado em colisão com um trem [comboio] ou um veículo ferroviário',
      },
      {
        code: 'V36',
        name: 'Ocupante de um triciclo motorizado traumatizado em colisão com outro veículo não-motorizado',
      },
      {
        code: 'V37',
        name: 'Ocupante de um triciclo motorizado traumatizado em colisão com um objeto fixo ou parado',
      },
      {
        code: 'V38',
        name: 'Ocupante de um triciclo motorizado traumatizado em um acidente de transporte sem colisão',
      },
      {
        code: 'V39',
        name: 'Ocupante de um triciclo motorizado traumatizado em outros acidentes de transporte e em acidentes de transporte não especificados',
      },
      {
        code: 'V40',
        name: 'Ocupante de um automóvel [carro] traumatizado em colisão com um pedestre ou um animal',
      },
      {
        code: 'V41',
        name: 'Ocupante de um automóvel [carro] traumatizado em colisão com um veículo a pedal',
      },
      {
        code: 'V42',
        name: 'Ocupante de um automóvel [carro] traumatizado em colisão com outro veículo a motor de duas ou três rodas',
      },
      {
        code: 'V43',
        name: 'Ocupante de um automóvel [carro] traumatizado em colisão com um automóvel [carro], pick up ou caminhonete',
      },
      {
        code: 'V44',
        name: 'Ocupante de um automóvel [carro] traumatizado em colisão com um veículo de transporte pesado ou um ônibus',
      },
      {
        code: 'V45',
        name: 'Ocupante de um automóvel [carro] traumatizado em colisão com um trem [comboio] ou um veículo ferroviário',
      },
      {
        code: 'V46',
        name: 'Ocupante de um automóvel [carro] traumatizado em colisão com outro veículo não-motorizado',
      },
      {
        code: 'V47',
        name: 'Ocupante de um automóvel [carro] traumatizado em colisão com um objeto fixo ou parado',
      },
      {
        code: 'V48',
        name: 'Ocupante de um automóvel [carro] traumatizado em um acidente de transporte sem colisão',
      },
      {
        code: 'V49',
        name: 'Ocupante de um automóvel [carro] traumatizado em outro acidentes de transporte e em acidentes de transporte não especificados',
      },
      {
        code: 'V50',
        name: 'Ocupante de uma caminhonete traumatizado em colisão com um pedestre ou um animal',
      },
      {
        code: 'V51',
        name: 'Ocupante de uma caminhonete traumatizado em colisão com um veículo a pedal',
      },
      {
        code: 'V52',
        name: 'Ocupante de uma caminhonete traumatizado em colisão com veículo a motor de duas ou três rodas',
      },
      {
        code: 'V53',
        name: 'Ocupante de uma caminhonete traumatizado em colisão com um automóvel [carro] ou uma caminhonete',
      },
      {
        code: 'V54',
        name: 'Ocupante de uma caminhonete traumatizado em colisão com um veículo de transporte pesado ou um ônibus',
      },
      {
        code: 'V55',
        name: 'Ocupante de uma caminhonete traumatizado em colisão com um trem [comboio] ou veículo ferroviário',
      },
      {
        code: 'V56',
        name: 'Ocupante de uma caminhonete traumatizado em colisão com outro veículo não-motorizado',
      },
      {
        code: 'V57',
        name: 'Ocupante de uma caminhonete traumatizado em colisão com um objeto fixo ou parado',
      },
      {
        code: 'V58',
        name: 'Ocupante de uma caminhonete traumatizado em um acidente de transporte sem colisão',
      },
      {
        code: 'V59',
        name: 'Ocupante de uma caminhonete traumatizado em outros acidentes de transporte e em acidentes de transporte não especificados',
      },
      {
        code: 'V60',
        name: 'Ocupante de um veículo de transporte pesado traumatizado em colisão com um pedestre ou um animal',
      },
      {
        code: 'V61',
        name: 'Ocupante de um veículo de transporte pesado traumatizado em colisão com um veículo a pedal',
      },
      {
        code: 'V62',
        name: 'Ocupante de um veículo de transporte pesado traumatizado em colisão com um veículo a motor de duas ou três rodas',
      },
      {
        code: 'V63',
        name: 'Ocupante de um veículo de transporte pesado traumatizado em colisão com um automóvel [carro] ou uma caminhonete',
      },
      {
        code: 'V64',
        name: 'Ocupante de um veículo de transporte pesado traumatizado em colisão com um outro veículo de transporte pesado ou um ônibus',
      },
      {
        code: 'V65',
        name: 'Ocupante de um veículo de transporte pesado traumatizado em colisão com um trem [comboio] ou um veículo ferroviário',
      },
      {
        code: 'V66',
        name: 'Ocupante de um veículo de transporte pesado traumatizado em colisão com um outro veículo não-motorizado',
      },
      {
        code: 'V67',
        name: 'Ocupante de um veículo de transporte pesado traumatizado em colisão com um objeto fixo ou parado',
      },
      {
        code: 'V68',
        name: 'Ocupante de um veículo de transporte pesado traumatizado em um acidente de transporte sem colisão',
      },
      {
        code: 'V69',
        name: 'Ocupante de um veículo de transporte pesado traumatizado em outros acidentes de transporte não especificados',
      },
      {
        code: 'V70',
        name: 'Ocupante de um ônibus traumatizado em colisão com um pedestre ou um animal',
      },
      {
        code: 'V71',
        name: 'Ocupante de um ônibus traumatizado em colisão com um veículo a pedal',
      },
      {
        code: 'V72',
        name: 'Ocupante de um ônibus traumatizado em colisão com um outro veículo a motor de duas ou três rodas',
      },
      {
        code: 'V73',
        name: 'Ocupante de um ônibus traumatizado em colisão com um automóvel [carro] ou uma caminhonete',
      },
      {
        code: 'V74',
        name: 'Ocupante de um ônibus traumatizado em colisão com um veículo de transporte pesado ou um ônibus',
      },
      {
        code: 'V75',
        name: 'Ocupante de um ônibus traumatizado em colisão com um trem [comboio] ou um veículo ferroviário',
      },
      {
        code: 'V76',
        name: 'Ocupante de um ônibus traumatizado em colisão com outro veículo não-motorizado',
      },
      {
        code: 'V77',
        name: 'Ocupante de um ônibus traumatizado em colisão com um objeto fixo ou parado',
      },
      {
        code: 'V78',
        name: 'Ocupante de um ônibus traumatizado em um acidente de transporte sem colisão',
      },
      {
        code: 'V79',
        name: 'Ocupante de um ônibus traumatizado em outros acidentes de transporte e em acidentes de transporte não especificados',
      },
      {
        code: 'V80',
        name: 'Pessoa montada em animal ou ocupante de um veículo a tração animal traumatizado em um acidente de transporte',
      },
      {
        code: 'V81',
        name: 'Ocupante de um trem [comboio] ou um veículo ferroviário traumatizado em um acidente de transporte',
      },
      {
        code: 'V82',
        name: 'Ocupante de um bonde [carro elétrico] traumatizado em um acidente de transporte',
      },
      {
        code: 'V83',
        name: 'Ocupante de um veículo especial a motor usado principalmente em áreas industriais traumatizado em um acidente de transporte',
      },
      {
        code: 'V84',
        name: 'Ocupante de um veículo especial a motor de uso essencialmente agrícola traumatizado em um acidente de transporte',
      },
      {
        code: 'V85',
        name: 'Ocupante de um veículo a motor especial de construções traumatizado em um acidente de transporte',
      },
      {
        code: 'V86',
        name: 'Ocupante de um veículo especial para qualquer terreno ou de outro veículo a motor projetado essencialmente para uso não em via pública, traumatizado em um acidente de transporte',
      },
      {
        code: 'V87',
        name: 'Acidente de trânsito de tipo especificado, mas sendo desconhecido o modo de transporte da vítima',
      },
      {
        code: 'V88',
        name: 'Acidente não-de-trânsito de tipo especificado, mas sendo desconhecido o modo de transporte da vítima',
      },
      {
        code: 'V89',
        name: 'Acidente com um veículo a motor ou não-motorizado, tipo(s) de veículo(s) não especificado(s)',
      },
      {
        code: 'V90',
        name: 'Acidente com embarcação causando afogamento e submersão',
      },
      {
        code: 'V91',
        name: 'Acidente com embarcação causando outro tipo de traumatismo',
      },
      {
        code: 'V92',
        name: 'Afogamento e submersão relacionados com transporte por água sem acidente com a embarcação',
      },
      {
        code: 'V93',
        name: 'Acidente a bordo de uma embarcação, sem acidente da embarcação e não causando afogamento ou submersão',
      },
      {
        code: 'V94',
        name: 'Outros acidentes de transporte por água e os não especificados',
      },
      {
        code: 'V95',
        name: 'Acidente de aeronave a motor causando traumatismo ao ocupante',
      },
      {
        code: 'V96',
        name: 'Acidente de uma aeronave sem motor causando traumatismo a ocupante',
      },
      {
        code: 'V97',
        name: 'Outros acidentes especificados de transporte aéreo',
      },
      {
        code: 'V98',
        name: 'Outros acidentes de transporte especificados',
      },
      {
        code: 'V99',
        name: 'Acidente de transporte não especificado',
      },
      {
        code: 'W00',
        name: 'Queda no mesmo nível envolvendo gelo e neve',
      },
      {
        code: 'W01',
        name: 'Queda no mesmo nível por escorregão, tropeção ou passos em falsos [traspés]',
      },
      {
        code: 'W02',
        name: 'Queda envolvendo patins de rodas ou para gelo, esqui ou pranchas de rodas',
      },
      {
        code: 'W03',
        name: 'Outras quedas no mesmo nível por colisão com ou empurrão por outra pessoa',
      },
      {
        code: 'W04',
        name: 'Queda, enquanto estava sendo carregado ou apoiado por outra(s) pessoa(s)',
      },
      {
        code: 'W05',
        name: 'Queda envolvendo uma cadeira de rodas',
      },
      {
        code: 'W06',
        name: 'Queda de um leito',
      },
      {
        code: 'W07',
        name: 'Queda de uma cadeira',
      },
      {
        code: 'W08',
        name: 'Queda de outro tipo de mobília',
      },
      {
        code: 'W09',
        name: 'Queda envolvendo equipamento de playground',
      },
      {
        code: 'W10',
        name: 'Queda em ou de escadas ou degraus',
      },
      {
        code: 'W11',
        name: 'Queda em ou de escadas de mão',
      },
      {
        code: 'W12',
        name: 'Queda em ou de um andaime',
      },
      {
        code: 'W13',
        name: 'Queda de ou para fora de edifícios ou outras estruturas',
      },
      {
        code: 'W14',
        name: 'Queda de árvore',
      },
      {
        code: 'W15',
        name: 'Queda de penhasco',
      },
      {
        code: 'W16',
        name: 'Mergulho ou pulo na água causando outro traumatismo que não afogamento ou submersão',
      },
      {
        code: 'W17',
        name: 'Outras quedas de um nível a outro',
      },
      {
        code: 'W18',
        name: 'Outras quedas no mesmo nível',
      },
      {
        code: 'W19',
        name: 'Queda sem especificação',
      },
      {
        code: 'W20',
        name: 'Impacto causado por objeto lançado, projetado ou em queda',
      },
      {
        code: 'W21',
        name: 'Impacto acidental ativo ou passivo causado por equipamento esportivo',
      },
      {
        code: 'W22',
        name: 'Impacto acidental ativo ou passivo causado por outros objetos',
      },
      {
        code: 'W23',
        name: 'Apertado, colhido, comprimido ou esmagado dentro de ou entre objetos',
      },
      {
        code: 'W24',
        name: 'Contato com elevadores e instrumentos de transmissão, não classificados em outra parte',
      },
      {
        code: 'W25',
        name: 'Contato com vidro cortante',
      },
      {
        code: 'W26',
        name: 'Contato com faca, espada e punhal',
      },
      {
        code: 'W27',
        name: 'Contato com ferramentas manuais sem motor',
      },
      {
        code: 'W28',
        name: 'Contato com segadeira motorizada para cortar ou aparar a grama',
      },
      {
        code: 'W29',
        name: 'Contato com outros utensílios manuais e aparelhos domésticos equipados com motor',
      },
      {
        code: 'W30',
        name: 'Contato com maquinaria agrícola',
      },
      {
        code: 'W31',
        name: 'Contato com outras máquinas e com as não especificadas',
      },
      {
        code: 'W32',
        name: 'Projétil de revólver',
      },
      {
        code: 'W33',
        name: 'Rifle, espingarda e armas de fogo de maior tamanho',
      },
      {
        code: 'W34',
        name: 'Projéteis de outras armas de fogo e das não especificadas',
      },
      {
        code: 'W35',
        name: 'Explosão ou ruptura de caldeira',
      },
      {
        code: 'W36',
        name: 'Explosão ou ruptura de cilindro de gás',
      },
      {
        code: 'W37',
        name: 'Explosão ou ruptura de pneumático, tubulação ou mangueira, pressurizados',
      },
      {
        code: 'W38',
        name: 'Explosão ou ruptura de outros aparelhos pressurizados especificados',
      },
      {
        code: 'W39',
        name: 'Queima de fogos de artifício',
      },
      {
        code: 'W40',
        name: 'Explosão de outros materiais',
      },
      {
        code: 'W41',
        name: 'Exposição a um jato de alta pressão',
      },
      {
        code: 'W42',
        name: 'Exposição ao ruído',
      },
      {
        code: 'W43',
        name: 'Exposição à vibração',
      },
      {
        code: 'W44',
        name: 'Penetração de corpo estranho no ou através de olho ou orifício natural',
      },
      {
        code: 'W45',
        name: 'Penetração de corpo ou objeto estranho através da pele',
      },
      {
        code: 'W46',
        name: 'Contato com agulha hipodérmica',
      },
      {
        code: 'W49',
        name: 'Exposição a outras forças mecânicas inanimadas e às não especificadas',
      },
      {
        code: 'W50',
        name: 'Golpe, pancada, pontapé, mordedura ou escoriação infligidos por outra pessoa',
      },
      {
        code: 'W51',
        name: 'Colisão entre duas pessoas',
      },
      {
        code: 'W52',
        name: 'Esmagado, empurrado ou pisoteado por multidão ou debandada em massa de pessoas',
      },
      {
        code: 'W53',
        name: 'Mordedura de rato',
      },
      {
        code: 'W54',
        name: 'Mordedura ou golpe provocado por cão',
      },
      {
        code: 'W55',
        name: 'Mordedura ou golpe provocado por outros animais mamíferos',
      },
      {
        code: 'W56',
        name: 'Contato com animais marinhos',
      },
      {
        code: 'W57',
        name: 'Mordeduras e picadas de inseto e de outros artrópodes, não-venenosos',
      },
      {
        code: 'W58',
        name: 'Mordedura ou golpe provocado por crocodilo ou aligátor',
      },
      {
        code: 'W59',
        name: 'Mordedura ou esmagamento provocado por outros répteis',
      },
      {
        code: 'W60',
        name: 'Contato com espinhos de plantas ou com folhas aguçadas',
      },
      {
        code: 'W64',
        name: 'Exposição a outras forças mecânicas animadas e às não especificadas',
      },
      {
        code: 'W65',
        name: 'Afogamento e submersão durante banho em banheira',
      },
      {
        code: 'W66',
        name: 'Afogamento e submersão consecutiva a queda dentro de uma banheira',
      },
      {
        code: 'W67',
        name: 'Afogamento e submersão em piscina',
      },
      {
        code: 'W68',
        name: 'Afogamento e submersão conseqüente a queda dentro de uma piscina',
      },
      {
        code: 'W69',
        name: 'Afogamento e submersão em águas naturais',
      },
      {
        code: 'W70',
        name: 'Afogamento e submersão conseqüentes a queda dentro de águas naturais',
      },
      {
        code: 'W73',
        name: 'Outros afogamentos e submersão especificados',
      },
      {
        code: 'W74',
        name: 'Afogamento e submersão não especificados',
      },
      {
        code: 'W75',
        name: 'Sufocação e estrangulamento acidental na cama',
      },
      {
        code: 'W76',
        name: 'Outro enforcamento e estrangulamento acidental',
      },
      {
        code: 'W77',
        name: 'Risco a respiração devido a desmoronamento, queda de terra e de outras substâncias',
      },
      {
        code: 'W78',
        name: 'Inalação do conteúdo gástrico',
      },
      {
        code: 'W79',
        name: 'Inalação e ingestão de alimentos causando obstrução do trato respiratório',
      },
      {
        code: 'W80',
        name: 'Inalação e ingestão de outros objetos causando obstrução do trato respiratório',
      },
      {
        code: 'W81',
        name: 'Confinado ou aprisionado em um ambiente pobre em oxigênio',
      },
      {
        code: 'W83',
        name: 'Outros riscos especificados à respiração',
      },
      {
        code: 'W84',
        name: 'Riscos não especificados à respiração',
      },
      {
        code: 'W85',
        name: 'Exposição a linhas de transmissão de corrente elétrica',
      },
      {
        code: 'W86',
        name: 'Exposição a outra corrente elétrica especificada',
      },
      {
        code: 'W87',
        name: 'Exposição a corrente elétrica não especificada',
      },
      {
        code: 'W88',
        name: 'Exposição a radiação ionizante',
      },
      {
        code: 'W89',
        name: 'Exposição a fontes luminosas artificiais visíveis ou à luz ultravioleta',
      },
      {
        code: 'W90',
        name: 'Exposição a outros tipos de radiação não-ionizante',
      },
      {
        code: 'W91',
        name: 'Exposição a tipo não especificado de radiação',
      },
      {
        code: 'W92',
        name: 'Exposição a um calor excessivo de origem artificial',
      },
      {
        code: 'W93',
        name: 'Exposição a um frio excessivo de origem artificial',
      },
      {
        code: 'W94',
        name: 'Exposição a alta, baixa e a variações da pressão atmosférica',
      },
      {
        code: 'W99',
        name: 'Exposição a outros fatores ambientais artificiais e aos não especificados',
      },
      {
        code: 'X00',
        name: 'Exposição a fogo não-controlado em um edifício ou outro tipo de construção',
      },
      {
        code: 'X01',
        name: 'Exposição a fogo não-controlado fora de um edifício ou de outro tipo de construção',
      },
      {
        code: 'X02',
        name: 'Exposição a fogo controlado em um edifício ou outro tipo de construção',
      },
      {
        code: 'X03',
        name: 'Exposição a fogo controlado fora de um edifício ou de outro tipo de construção',
      },
      {
        code: 'X04',
        name: 'Exposição a combustão de substância muito inflamável',
      },
      {
        code: 'X05',
        name: 'Exposição a combustão de roupa de dormir',
      },
      {
        code: 'X06',
        name: 'Exposição a combustão de outro tipo de roupa ou de acessórios',
      },
      {
        code: 'X08',
        name: 'Exposição a outro tipo especificado de fumaça, fogo ou chamas',
      },
      {
        code: 'X09',
        name: 'Exposição a tipo não especificado de fumaça, fogo ou chamas',
      },
      {
        code: 'X10',
        name: 'Contato com bebidas, alimentos, gordura e óleo de cozinha quentes',
      },
      {
        code: 'X11',
        name: 'Contato com água corrente quente de torneira',
      },
      {
        code: 'X12',
        name: 'Contato com outros líquidos quentes',
      },
      {
        code: 'X13',
        name: "Contato com vapor d'água e com vapores quentes",
      },
      {
        code: 'X14',
        name: 'Contato com ar e gases quentes',
      },
      {
        code: 'X15',
        name: 'Contato com aparelhos domésticos quentes',
      },
      {
        code: 'X16',
        name: 'Contato com aquecedores, radiadores e tubulação',
      },
      {
        code: 'X17',
        name: 'Contato com motores, máquinas e ferramentas quentes',
      },
      {
        code: 'X18',
        name: 'Contato com outros metais quentes',
      },
      {
        code: 'X19',
        name: 'Contato com outras fontes de calor ou com substâncias quentes não especificados',
      },
      {
        code: 'X20',
        name: 'Contato com serpentes e lagartos venenosos',
      },
      {
        code: 'X21',
        name: 'Contato com aranhas venenosas',
      },
      {
        code: 'X22',
        name: 'Contato com escorpiões',
      },
      {
        code: 'X23',
        name: 'Contato com abelhas, vespas e vespões',
      },
      {
        code: 'X24',
        name: 'Contato com centopéias e miriápodes venenosas (tropicais)',
      },
      {
        code: 'X25',
        name: 'Contato com outros artrópodes venenosos',
      },
      {
        code: 'X26',
        name: 'Contato com animais e plantas marinhos venenosos',
      },
      {
        code: 'X27',
        name: 'Contato com outros animais venenosos especificados',
      },
      {
        code: 'X28',
        name: 'Contato com outras plantas venenosas especificadas',
      },
      {
        code: 'X29',
        name: 'Contato com animais ou plantas venenosos, sem especificação',
      },
      {
        code: 'X30',
        name: 'Exposição a calor natural excessivo',
      },
      {
        code: 'X31',
        name: 'Exposição a frio natural excessivo',
      },
      {
        code: 'X32',
        name: 'Exposição à luz solar',
      },
      {
        code: 'X33',
        name: 'Vítima de raio',
      },
      {
        code: 'X34',
        name: 'Vítima de terremoto',
      },
      {
        code: 'X35',
        name: 'Vítima de erupção vulcânica',
      },
      {
        code: 'X36',
        name: 'Vítima de avalanche, desabamento de terra e outros movimentos da superfície terrestre',
      },
      {
        code: 'X37',
        name: 'Vítima de tempestade cataclísmica',
      },
      {
        code: 'X38',
        name: 'Vítima de inundação',
      },
      {
        code: 'X39',
        name: 'Exposição a outras forças da natureza e às não especificadas',
      },
      {
        code: 'X40',
        name: 'Envenenamento [intoxicação] acidental por e exposição a analgésicos, antipiréticos e anti-reumáticos, não-opiáceos',
      },
      {
        code: 'X41',
        name: 'Envenenamento [intoxicação] acidental por e exposição a anticonvulsivantes [antiepilépticos], sedativos, hipnóticos, antiparkinsonianos e psicotrópicos não classificadas em outra parte',
      },
      {
        code: 'X42',
        name: 'Envenenamento [intoxicação] acidental por e exposição a narcóticos e psicodislépticos [alucinógenos] não classificados em outra parte',
      },
      {
        code: 'X43',
        name: 'Envenenamento [intoxicação] acidental por e exposição a outras substâncias farmacológicas de ação sobre o sistema nervoso autônomo',
      },
      {
        code: 'X44',
        name: 'Envenenamento [intoxicação] acidental por e exposição a outras drogas, medicamentos e substâncias biológicas não especificadas',
      },
      {
        code: 'X45',
        name: 'Envenenamento [intoxicação] acidental por e exposição ao álcool',
      },
      {
        code: 'X46',
        name: 'Envenenamento [intoxicação] acidental por e exposição a solventes orgânicos e hidrocarbonetos halogenados e seus vapores',
      },
      {
        code: 'X47',
        name: 'Intoxicação acidental por e exposição a outros gases e vapores',
      },
      {
        code: 'X48',
        name: 'Envenenamento [intoxicação] acidental por e exposição a pesticidas',
      },
      {
        code: 'X49',
        name: 'Envenenamento [intoxicação] acidental por e exposição a outras substâncias químicas nocivas e às não especificadas',
      },
      {
        code: 'X50',
        name: 'Excesso de exercícios e movimentos vigorosos ou repetitivos',
      },
      {
        code: 'X51',
        name: 'Viagem e movimento',
      },
      {
        code: 'X52',
        name: 'Estadia prolongada em ambiente agravitacional',
      },
      {
        code: 'X53',
        name: 'Falta de alimento',
      },
      {
        code: 'X54',
        name: 'Falta de água',
      },
      {
        code: 'X57',
        name: 'Privação não especificada',
      },
      {
        code: 'X58',
        name: 'Exposição a outros fatores especificados',
      },
      {
        code: 'X59',
        name: 'Exposição a fatores não especificados',
      },
      {
        code: 'X60',
        name: 'Auto-intoxicação por e exposição, intencional, a analgésicos, antipiréticos e anti-reumáticos, não-opiáceos',
      },
      {
        code: 'X61',
        name: 'Auto-intoxicação por e exposição, intencional, a drogas anticonvulsivantes [antiepilépticos] sedativos, hipnóticos, antiparkinsonianos e psicotrópicos não classificados em outra parte',
      },
      {
        code: 'X62',
        name: 'Auto-intoxicação por e exposição, intencional, a narcóticos e psicodislépticos [alucinógenos] não classificados em outra parte',
      },
      {
        code: 'X63',
        name: 'Auto-intoxicação por e exposição, intencional, a outras substâncias farmacológicas de ação sobre o sistema nervoso autônomo',
      },
      {
        code: 'X64',
        name: 'Auto-intoxicação por e exposição, intencional, a outras drogas, medicamentos e substâncias biológicas e às não especificadas',
      },
      {
        code: 'X65',
        name: 'Auto-intoxicação voluntária por álcool',
      },
      {
        code: 'X66',
        name: 'Auto-intoxicação intencional por solventes orgânicos, hidrocarbonetos halogenados e seus vapores',
      },
      {
        code: 'X67',
        name: 'Auto-intoxicação intencional por outros gases e vapores',
      },
      {
        code: 'X68',
        name: 'Auto-intoxicação por e exposição, intencional, a pesticidas',
      },
      {
        code: 'X69',
        name: 'Auto-intoxicação por e exposição, intencional, a outros produtos químicos e substâncias nocivas não especificadas',
      },
      {
        code: 'X70',
        name: 'Lesão autoprovocada intencionalmente por enforcamento, estrangulamento e sufocação',
      },
      {
        code: 'X71',
        name: 'Lesão autoprovocada intencionalmente por afogamento e submersão',
      },
      {
        code: 'X72',
        name: 'Lesão autoprovocada intencionalmente por disparo de arma de fogo de mão',
      },
      {
        code: 'X73',
        name: 'Lesão autoprovocada intencionalmente por disparo de espingarda, carabina, ou arma de fogo de maior calibre',
      },
      {
        code: 'X74',
        name: 'Lesão autoprovocada intencionalmente por disparo de outra arma de fogo e de arma de fogo não especificada',
      },
      {
        code: 'X75',
        name: 'Lesão autoprovocada intencionalmente por dispositivos explosivos',
      },
      {
        code: 'X76',
        name: 'Lesão autoprovocada intencionalmente pela fumaça, pelo fogo e por chamas',
      },
      {
        code: 'X77',
        name: 'Lesão autoprovocada intencionalmente por vapor de água, gases ou objetos quentes',
      },
      {
        code: 'X78',
        name: 'Lesão autoprovocada intencionalmente por objeto cortante ou penetrante',
      },
      {
        code: 'X79',
        name: 'Lesão autoprovocada intencionalmente por objeto contundente',
      },
      {
        code: 'X80',
        name: 'Lesão autoprovocada intencionalmente por precipitação de um lugar elevado',
      },
      {
        code: 'X81',
        name: 'Lesão autoprovocada intencionalmente por precipitação ou permanência diante de um objeto em movimento',
      },
      {
        code: 'X82',
        name: 'Lesão autoprovocada intencionalmente por impacto de um veículo a motor',
      },
      {
        code: 'X83',
        name: 'Lesão autoprovocada intencionalmente por outros meios especificados',
      },
      {
        code: 'X84',
        name: 'Lesão autoprovocada intencionalmente por meios não especificados',
      },
      {
        code: 'X85',
        name: 'Agressão por meio de drogas, medicamentos e substâncias biológicas',
      },
      {
        code: 'X86',
        name: 'Agressão por meio de substâncias corrosivas',
      },
      {
        code: 'X87',
        name: 'Agressão por pesticidas',
      },
      {
        code: 'X88',
        name: 'Agressão por meio de gases e vapores',
      },
      {
        code: 'X89',
        name: 'Agressão por meio de outros produtos químicos e substâncias nocivas especificados',
      },
      {
        code: 'X90',
        name: 'Agressão por meio de produtos químicos e substâncias nocivas não especificados',
      },
      {
        code: 'X91',
        name: 'Agressão por meio de enforcamento, estrangulamento e sufocação',
      },
      {
        code: 'X92',
        name: 'Agressão por meio de afogamento e submersão',
      },
      {
        code: 'X93',
        name: 'Agressão por meio de disparo de arma de fogo de mão',
      },
      {
        code: 'X94',
        name: 'Agressão por meio de disparo de espingarda, carabina ou arma de fogo de maior calibre',
      },
      {
        code: 'X95',
        name: 'Agressão por meio de disparo de outra arma de fogo ou de arma não especificada',
      },
      {
        code: 'X96',
        name: 'Agressão por meio de material explosivo',
      },
      {
        code: 'X97',
        name: 'Agressão por meio de fumaça, fogo e chamas',
      },
      {
        code: 'X98',
        name: 'Agressão por meio de vapor de água, gases ou objetos quentes',
      },
      {
        code: 'X99',
        name: 'Agressão por meio de objeto cortante ou penetrante',
      },
      {
        code: 'Y00',
        name: 'Agressão por meio de um objeto contundente',
      },
      {
        code: 'Y01',
        name: 'Agressão por meio de projeção de um lugar elevado',
      },
      {
        code: 'Y02',
        name: 'Agressão por meio de projeção ou colocação da vítima diante de um objeto em movimento',
      },
      {
        code: 'Y03',
        name: 'Agressão por meio de impacto de um veículo a motor',
      },
      {
        code: 'Y04',
        name: 'Agressão por meio de força corporal',
      },
      {
        code: 'Y05',
        name: 'Agressão sexual por meio de força física',
      },
      {
        code: 'Y06',
        name: 'Negligência e abandono',
      },
      {
        code: 'Y07',
        name: 'Outras síndromes de maus tratos',
      },
      {
        code: 'Y08',
        name: 'Agressão por outros meios especificados',
      },
      {
        code: 'Y09',
        name: 'Agressão por meios não especificados',
      },
      {
        code: 'Y10',
        name: 'Envenenamento [intoxicação] por e exposição a analgésicos, antipiréticos e anti-reumáticos não-opiáceos, intenção não determinada',
      },
      {
        code: 'Y11',
        name: 'Envenenamento [intoxicação] por e exposição a anticonvulsivantes [antiepilépticos], sedativos, hipnóticos, antiparkinsonianos e psicotrópicos não classificados em outra parte, intenção não determinada',
      },
      {
        code: 'Y12',
        name: 'Envenenamento [intoxicação] por e exposição a narcóticos e a psicodislépticos [alucinógenos] não classificados em outra parte, intenção não determinada',
      },
      {
        code: 'Y13',
        name: 'Envenenamento [intoxicação] por e exposição a outras substâncias farmacológicas de ação sobre o sistema nervoso autônomo, intenção não determinada',
      },
      {
        code: 'Y14',
        name: 'Envenenamento [intoxicação] por e exposição a outras drogas, medicamentos e substâncias biológicas e as não especificadas, intenção não determinada',
      },
      {
        code: 'Y15',
        name: 'Envenenamento [intoxicação] por e exposição ao álcool, intenção não determinada',
      },
      {
        code: 'Y16',
        name: 'Envenenamento [intoxicação] por e exposição a solventes orgânicos e hidrocarbonetos halogenados e seus vapores, intenção não determinada',
      },
      {
        code: 'Y17',
        name: 'Envenenamento [intoxicação] por e exposição a outros gases e vapores, intenção não determinada',
      },
      {
        code: 'Y18',
        name: 'Envenenamento [intoxicação] por e exposição a pesticidas, intenção não determinada',
      },
      {
        code: 'Y19',
        name: 'Envenenamento [intoxicação] por e exposição a outros produtos químicos e substâncias nocivas e aos não especificados, intenção não determinada',
      },
      {
        code: 'Y20',
        name: 'Enforcamento, estrangulamento e sufocação, intenção não determinada',
      },
      {
        code: 'Y21',
        name: 'Afogamento e submersão, intenção não determinada',
      },
      {
        code: 'Y22',
        name: 'Disparo de pistola, intenção não determinada',
      },
      {
        code: 'Y23',
        name: 'Disparo de fuzil, carabina e arma de fogo de maior calibre, intenção não determinada',
      },
      {
        code: 'Y24',
        name: 'Disparo de outra arma de fogo e de arma de fogo não especificada, intenção não determinada',
      },
      {
        code: 'Y25',
        name: 'Contato com material explosivo, intenção não determinada',
      },
      {
        code: 'Y26',
        name: 'Exposição a fumaça, fogo e chamas, intenção não determinada',
      },
      {
        code: 'Y27',
        name: 'Exposição a vapor de água, gases ou objetos quentes, intenção não determinada',
      },
      {
        code: 'Y28',
        name: 'Contato com objeto cortante ou penetrante, intenção não determinada',
      },
      {
        code: 'Y29',
        name: 'Contato com objeto contundente, intenção não determinada',
      },
      {
        code: 'Y30',
        name: 'Queda, salto ou empurrado de um lugar elevado, intenção não determinada',
      },
      {
        code: 'Y31',
        name: 'Queda, permanência ou corrida diante de um objeto em movimento, intenção não determinada',
      },
      {
        code: 'Y32',
        name: 'Impacto de um veículo a motor, intenção não determinada',
      },
      {
        code: 'Y33',
        name: 'Outros fatos ou eventos especificados, intenção não determinada',
      },
      {
        code: 'Y34',
        name: 'Fatos ou eventos não especificados e intenção não determinada',
      },
      {
        code: 'Y35',
        name: 'Intervenção legal',
      },
      {
        code: 'Y36',
        name: 'Operações de guerra',
      },
      {
        code: 'Y40',
        name: 'Efeitos adversos de antibióticos sistêmicos',
      },
      {
        code: 'Y41',
        name: 'Efeitos adversos de outros antiinfecciosos e antiparasitários sistêmicos',
      },
      {
        code: 'Y42',
        name: 'Efeitos adversos de hormônios e seus substitutos sintéticos e antagonistas, não classificados em outra parte',
      },
      {
        code: 'Y43',
        name: 'Efeitos adversos de substâncias de ação primariamente sistêmica',
      },
      {
        code: 'Y44',
        name: 'Efeitos adversos de substâncias farmacológicas que atuam primariamente sobre os constituintes do sangue',
      },
      {
        code: 'Y45',
        name: 'Efeitos adversos de substâncias analgésicas, antipiréticas e antiinflamatórias',
      },
      {
        code: 'Y46',
        name: 'Efeitos adversos de drogas anticonvulsivantes (antiepilépticas) e antiparkinsonianas',
      },
      {
        code: 'Y47',
        name: 'Efeitos adversos de sedativos, hipnóticos e tranquilizantes [ansiolíticos]',
      },
      {
        code: 'Y48',
        name: 'Efeitos adversos de anestésicos e gases terapêuticos',
      },
      {
        code: 'Y49',
        name: 'Efeitos adversos de substâncias psicotrópicas, não classificadas em outra parte',
      },
      {
        code: 'Y50',
        name: 'Efeitos adversos de estimulantes do sistema nervoso central, não classificados em outra parte',
      },
      {
        code: 'Y51',
        name: 'Efeitos adversos de drogas que atuam primariamente sobre o sistema nervoso autônomo',
      },
      {
        code: 'Y52',
        name: 'Efeitos adversos de substâncias que atuam primariamente sobre o aparelho cardiovascular',
      },
      {
        code: 'Y53',
        name: 'Efeitos adversos de substâncias que atuam primariamente sobre o aparelho gastrointestinal',
      },
      {
        code: 'Y54',
        name: 'Efeitos adversos de substâncias que atuam primariamente sobre o metabolismo da água, dos sais minerais e do ácido úrico',
      },
      {
        code: 'Y55',
        name: 'Efeitos adversos de substâncias que atuam primariamente sobre os músculos lisos e esqueléticos e sobre o aparelho respiratório',
      },
      {
        code: 'Y56',
        name: 'Efeitos adversos de substâncias de uso tópico que atuam primariamente sobre a pele e as membranas mucosas e drogas de uso oftalmológico, otorrinolaringológico e dentário',
      },
      {
        code: 'Y57',
        name: 'Efeitos adversos de outras drogas e medicamentos e as não especificadas',
      },
      {
        code: 'Y58',
        name: 'Efeitos adversos de vacinas bacterianas',
      },
      {
        code: 'Y59',
        name: 'Efeitos adversos de outras vacinas e substâncias biológicas e as não especificadas',
      },
      {
        code: 'Y60',
        name: 'Corte, punção, perfuração ou hemorragia acidentais durante a prestação de cuidados médicos ou cirúrgicos',
      },
      {
        code: 'Y61',
        name: 'Objeto estranho deixado acidentalmente no corpo durante a prestação de cuidados cirúrgicos e médicos',
      },
      {
        code: 'Y62',
        name: 'Assepsia insuficiente durante a prestação de cuidados cirúrgicos e médicos',
      },
      {
        code: 'Y63',
        name: 'Erros de dosagem durante a prestação de cuidados médicos e cirúrgicos',
      },
      {
        code: 'Y64',
        name: 'Medicamentos ou substâncias biológicas contaminados',
      },
      {
        code: 'Y65',
        name: 'Outros acidentes durante a prestação de cuidados médicos e cirúrgicos',
      },
      {
        code: 'Y66',
        name: 'Não administração de cuidado médico e cirúrgico',
      },
      {
        code: 'Y69',
        name: 'Acidente não especificado durante a prestação de cuidado médico e cirúrgico',
      },
      {
        code: 'Y70',
        name: 'Dispositivos (aparelhos) de anestesiologia, associados a incidentes adversos',
      },
      {
        code: 'Y71',
        name: 'Dispositivos (aparelhos) cardiovasculares, associados a incidentes adversos',
      },
      {
        code: 'Y72',
        name: 'Dispositivos (aparelhos) utilizados em otorrinolaringologia, associados a incidentes adversos',
      },
      {
        code: 'Y73',
        name: 'Dispositivos (aparelhos) usados em gastroenterologia e em urologia, associados a incidentes adversos',
      },
      {
        code: 'Y74',
        name: 'Dispositivos (aparelhos) gerais de uso hospitalar ou pessoal, associados a incidentes adversos',
      },
      {
        code: 'Y75',
        name: 'Dispositivos (aparelhos) utilizados em neurologia, associados a incidentes adversos',
      },
      {
        code: 'Y76',
        name: 'Dispositivos (aparelhos) utilizados em obstetrícia e em ginecologia, associados a incidentes adversos',
      },
      {
        code: 'Y77',
        name: 'Dispositivos (aparelhos) utilizados em oftalmologia, associados a incidentes adversos',
      },
      {
        code: 'Y78',
        name: 'Dispositivos (aparelhos) utilizados em radiologia, associados a incidentes adversos',
      },
      {
        code: 'Y79',
        name: 'Dispositivos (aparelhos) ortopédicos, associado a incidentes adversos',
      },
      {
        code: 'Y80',
        name: 'Dispositivos (aparelhos) utilizados em medicina física (fisiatria), associado a incidentes adversos',
      },
      {
        code: 'Y81',
        name: 'Dispositivos (aparelhos) utilizados em cirurgia geral ou cirurgia plástica, associados a incidente adversos',
      },
      {
        code: 'Y82',
        name: 'Outros dispositivos (aparelhos) associados a incidentes adversos e os não especificados',
      },
      {
        code: 'Y83',
        name: 'Reação anormal em paciente ou complicação tardia, causadas por intervenção cirúrgica e por outros atos cirúrgicos, sem menção de acidente durante a intervenção',
      },
      {
        code: 'Y84',
        name: 'Reação anormal em paciente ou complicação tardia, causadas por outros procedimentos médicos, sem menção de acidente durante o procedimento',
      },
      {
        code: 'Y85',
        name: 'Seqüelas de acidentes de transporte',
      },
      {
        code: 'Y86',
        name: 'Seqüelas de outros acidentes',
      },
      {
        code: 'Y87',
        name: 'Seqüelas de uma lesão autoprovocada intencionalmente, de agressão ou de um fato cuja intenção é indeterminada',
      },
      {
        code: 'Y88',
        name: 'Seqüelas de cuidado médico ou cirúrgico considerados como uma causa externa',
      },
      {
        code: 'Y89',
        name: 'Seqüelas de outras causas externas',
      },
      {
        code: 'Y90',
        name: 'Evidência de alcoolismo determinada por taxas de alcoolemia',
      },
      {
        code: 'Y91',
        name: 'Evidência de alcoolismo determinada pelo nível da intoxicação',
      },
      {
        code: 'Y95',
        name: 'Circunstância relativa as condições nosocomiais (hospitalares)',
      },
      {
        code: 'Y96',
        name: 'Circunstância relativa às condições de trabalho',
      },
      {
        code: 'Y97',
        name: 'Circunstâncias relativas a condições de poluição ambiental',
      },
      {
        code: 'Y98',
        name: 'Circunstâncias relativas a condições do modo de vida',
      },
      {
        code: 'Z00',
        name: 'Exame geral e investigação de pessoas sem queixas ou diagnóstico relatado',
      },
      {
        code: 'Z01',
        name: 'Outros exames e investigações especiais de pessoas sem queixa ou diagnóstico relatado',
      },
      {
        code: 'Z02',
        name: 'Exame médico e consulta com finalidades administrativas',
      },
      {
        code: 'Z03',
        name: 'Observação e avaliação médica por doenças e afecções suspeitas',
      },
      {
        code: 'Z04',
        name: 'Exame e observação por outras razões',
      },
      {
        code: 'Z08',
        name: 'Exame de seguimento após tratamento por neoplasia maligna',
      },
      {
        code: 'Z09',
        name: 'Exame de seguimento após tratamento de outras afecções que não neoplasias malignas',
      },
      {
        code: 'Z10',
        name: 'Exame geral de rotina (check up) de uma subpopulação definida',
      },
      {
        code: 'Z11',
        name: 'Exame especial de rastreamento (screening) de doenças infecciosas e parasitárias',
      },
      {
        code: 'Z12',
        name: 'Exame especial de rastreamento (screening) de neoplasias',
      },
      {
        code: 'Z13',
        name: 'Exame especial de rastreamento (screening) de outros transtornos e doenças',
      },
      {
        code: 'Z20',
        name: 'Contato com e exposição a doenças transmissíveis',
      },
      {
        code: 'Z21',
        name: 'Estado de infecção assintomática pelo vírus da imunodeficiência humana [HIV]',
      },
      {
        code: 'Z22',
        name: 'Portador de doença infecciosa',
      },
      {
        code: 'Z23',
        name: 'Necessidade de imunização contra uma única doença bacteriana',
      },
      {
        code: 'Z24',
        name: 'Necessidade de imunização contra algumas doenças virais únicas',
      },
      {
        code: 'Z25',
        name: 'Necessidade de imunização contra outras doenças virais únicas',
      },
      {
        code: 'Z26',
        name: 'Necessidade de imunização contra outras doenças infecciosas únicas',
      },
      {
        code: 'Z27',
        name: 'Necessidade de imunização associada contra combinações de doenças infecciosas',
      },
      {
        code: 'Z28',
        name: 'Imunização não realizada',
      },
      {
        code: 'Z29',
        name: 'Necessidade de outras medidas profiláticas',
      },
      {
        code: 'Z30',
        name: 'Anticoncepção',
      },
      {
        code: 'Z31',
        name: 'Medidas de procriação',
      },
      {
        code: 'Z32',
        name: 'Exame ou teste de gravidez',
      },
      {
        code: 'Z33',
        name: 'Gravidez como achado casual',
      },
      {
        code: 'Z34',
        name: 'Supervisão de gravidez normal',
      },
      {
        code: 'Z35',
        name: 'Supervisão de gravidez de alto risco',
      },
      {
        code: 'Z36',
        name: 'Rastreamento (screening) pré-natal',
      },
      {
        code: 'Z37',
        name: 'Resultado do parto',
      },
      {
        code: 'Z38',
        name: 'Nascidos vivos [nado-vivos] segundo o local de nascimento',
      },
      {
        code: 'Z39',
        name: 'Assistência e exame pós-natal',
      },
      {
        code: 'Z40',
        name: 'Cirurgia profilática',
      },
      {
        code: 'Z41',
        name: 'Procedimentos para outros propósitos exceto cuidados de saúde',
      },
      {
        code: 'Z42',
        name: 'Seguimento envolvendo cirurgia plástica',
      },
      {
        code: 'Z43',
        name: 'Atenção a orifícios artificiais',
      },
      {
        code: 'Z44',
        name: 'Colocação e ajustamento de aparelhos de prótese externa',
      },
      {
        code: 'Z45',
        name: 'Ajustamento e manuseio de dispositivo implantado',
      },
      {
        code: 'Z46',
        name: 'Colocação e ajustamento de outros aparelhos',
      },
      {
        code: 'Z47',
        name: 'Outros cuidados de seguimento ortopédico',
      },
      {
        code: 'Z48',
        name: 'Outro seguimento cirúrgico',
      },
      {
        code: 'Z49',
        name: 'Cuidados envolvendo diálise',
      },
      {
        code: 'Z50',
        name: 'Cuidados envolvendo o uso de procedimentos de reabilitação',
      },
      {
        code: 'Z51',
        name: 'Outros cuidados médicos',
      },
      {
        code: 'Z52',
        name: 'Doadores de órgãos e tecidos',
      },
      {
        code: 'Z53',
        name: 'Pessoas em contato com serviços de saúde para procedimentos específicos não realizados',
      },
      {
        code: 'Z54',
        name: 'Convalescença',
      },
      {
        code: 'Z55',
        name: 'Problemas relacionados com a educação e com a alfabetização',
      },
      {
        code: 'Z56',
        name: 'Problemas relacionados com o emprego e com o desemprego',
      },
      {
        code: 'Z57',
        name: 'Exposição ocupacional a fatores de risco',
      },
      {
        code: 'Z58',
        name: 'Problemas relacionados com o ambiente físico',
      },
      {
        code: 'Z59',
        name: 'Problemas relacionados com a habitação e com as condições econômicas',
      },
      {
        code: 'Z60',
        name: 'Problemas relacionados com o meio social',
      },
      {
        code: 'Z61',
        name: 'Problemas relacionados com eventos negativos de vida na infância',
      },
      {
        code: 'Z62',
        name: 'Outros problemas relacionados com a educação da criança',
      },
      {
        code: 'Z63',
        name: 'Outros problemas relacionados com o grupo primário de apoio, inclusive com a situação familiar',
      },
      {
        code: 'Z64',
        name: 'Problemas relacionados com algumas outras circunstâncias psicossociais',
      },
      {
        code: 'Z65',
        name: 'Problemas relacionados com outras circunstâncias psicossociais',
      },
      {
        code: 'Z70',
        name: 'Aconselhamento relativo às atitudes, comportamento e orientação em matéria de sexualidade',
      },
      {
        code: 'Z71',
        name: 'Pessoas em contato com os serviços de saúde para outros aconselhamentos e conselho médico, não classificados em outra parte',
      },
      {
        code: 'Z72',
        name: 'Problemas relacionados com o estilo de vida',
      },
      {
        code: 'Z73',
        name: 'Problemas relacionados com a organização de seu modo de vida',
      },
      {
        code: 'Z74',
        name: 'Problemas relacionados com a dependência de uma pessoa que oferece cuidados de saúde',
      },
      {
        code: 'Z75',
        name: 'Problemas relacionados com as facilidades médicas e outros cuidados de saúde',
      },
      {
        code: 'Z76',
        name: 'Pessoas em contato com os serviços de saúde em outras circunstâncias',
      },
      {
        code: 'Z80',
        name: 'História familiar de neoplasia maligna',
      },
      {
        code: 'Z81',
        name: 'História familiar de transtornos mentais e comportamentais',
      },
      {
        code: 'Z82',
        name: 'História familiar de algumas incapacidades e doenças crônicas que conduzem a incapacitação',
      },
      {
        code: 'Z83',
        name: 'História familiar de outros transtornos específicos',
      },
      {
        code: 'Z84',
        name: 'História familiar de outras afecções',
      },
      {
        code: 'Z85',
        name: 'História pessoal de neoplasia maligna',
      },
      {
        code: 'Z86',
        name: 'História pessoal de algumas outras doenças',
      },
      {
        code: 'Z87',
        name: 'História pessoal de outras doenças e afecções',
      },
      {
        code: 'Z88',
        name: 'História pessoal de alergia a drogas, medicamentos e a substâncias biológicas',
      },
      {
        code: 'Z89',
        name: 'Ausência adquirida de membros',
      },
      {
        code: 'Z90',
        name: 'Ausência adquirida de órgãos não classificados em outra parte',
      },
      {
        code: 'Z91',
        name: 'História pessoal de fatores de risco, não classificados em outra parte',
      },
      {
        code: 'Z92',
        name: 'História pessoal de tratamento médico',
      },
      {
        code: 'Z93',
        name: 'Orifícios artificiais',
      },
      {
        code: 'Z94',
        name: 'Órgãos e tecidos transplantados',
      },
      {
        code: 'Z95',
        name: 'Presença de implantes e enxertos cardíacos e vasculares',
      },
      {
        code: 'Z96',
        name: 'Presença de outros implantes funcionais',
      },
      {
        code: 'Z97',
        name: 'Presença de outros dispositivos protéticos',
      },
      {
        code: 'Z98',
        name: 'Outros estados pós-cirúrgicos',
      },
      {
        code: 'Z99',
        name: 'Dependência de máquinas e dispositivos capacitantes, não classificados em outra parte',
      },
      {
        code: 'U04',
        name: 'Síndrome respiratória aguda grave [severe acute respiratory syndrome SARS]',
      },
      {
        code: 'U80',
        name: 'Agente resistente à penicilina e antibióticos relacionados',
      },
      {
        code: 'U81',
        name: 'Agente resistente à vancomicina e antibióticos relacionados',
      },
      {
        code: 'U88',
        name: 'Agente resistente a múltiplos antibióticos',
      },
      {
        code: 'U89',
        name: 'Agente resistente a outros antibióticos e a antibióticos não especificados',
      },
      {
        code: 'U99',
        name: 'CID 10ª Revisão não disponível',
      },
    ])
  }
}
