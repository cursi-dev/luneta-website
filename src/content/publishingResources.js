export const locales = ['en', 'pt', 'pt-pt', 'es', 'es-mx', 'fr', 'de', 'it'];

const shared = {
    en: {
        resources: 'Resources', how: 'How we build Luneta', caseStudy: 'Technical case study', roadmap: 'Public roadmap',
        privacy: 'Privacy Policy', accessibility: 'Accessibility', available: 'Available', evolving: 'Evolving', exploring: 'Exploring',
        direction: 'This roadmap communicates direction, not a commitment to scope or timing.', currentBase: 'Current foundation'
    },
    pt: {
        resources: 'Recursos', how: 'Como construímos o Luneta', caseStudy: 'Estudo de caso técnico', roadmap: 'Roadmap público',
        privacy: 'Política de Privacidade', accessibility: 'Acessibilidade', available: 'Disponível', evolving: 'Em evolução', exploring: 'Explorando',
        direction: 'Este roadmap comunica direção, não um compromisso de escopo ou prazo.', currentBase: 'Base atual'
    },
    'pt-pt': {
        resources: 'Recursos', how: 'Como construímos o Luneta', caseStudy: 'Estudo de caso técnico', roadmap: 'Roadmap público',
        privacy: 'Política de Privacidade', accessibility: 'Acessibilidade', available: 'Disponível', evolving: 'Em evolução', exploring: 'A explorar',
        direction: 'Este roadmap comunica uma direção, não um compromisso de âmbito ou prazo.', currentBase: 'Base atual'
    },
    es: {
        resources: 'Recursos', how: 'Cómo construimos Luneta', caseStudy: 'Caso de estudio técnico', roadmap: 'Hoja de ruta pública',
        privacy: 'Política de Privacidad', accessibility: 'Accesibilidad', available: 'Disponible', evolving: 'En evolución', exploring: 'Explorando',
        direction: 'Esta hoja de ruta comunica una dirección, no un compromiso de alcance o plazo.', currentBase: 'Base actual'
    },
    'es-mx': {
        resources: 'Recursos', how: 'Cómo construimos Luneta', caseStudy: 'Caso de estudio técnico', roadmap: 'Hoja de ruta pública',
        privacy: 'Política de Privacidad', accessibility: 'Accesibilidad', available: 'Disponible', evolving: 'En evolución', exploring: 'Explorando',
        direction: 'Esta hoja de ruta comunica una dirección, no un compromiso de alcance ni fecha.', currentBase: 'Base actual'
    },
    fr: {
        resources: 'Ressources', how: 'Comment nous construisons Luneta', caseStudy: 'Étude de cas technique', roadmap: 'Feuille de route publique',
        privacy: 'Politique de confidentialité', accessibility: 'Accessibilité', available: 'Disponible', evolving: 'En évolution', exploring: 'À l’étude',
        direction: 'Cette feuille de route indique une direction, sans engagement de périmètre ni de calendrier.', currentBase: 'Socle actuel'
    },
    de: {
        resources: 'Ressourcen', how: 'Wie wir Luneta entwickeln', caseStudy: 'Technische Fallstudie', roadmap: 'Öffentliche Roadmap',
        privacy: 'Datenschutzerklärung', accessibility: 'Barrierefreiheit', available: 'Verfügbar', evolving: 'In Weiterentwicklung', exploring: 'In Erkundung',
        direction: 'Diese Roadmap zeigt eine Richtung und ist keine Zusage zu Umfang oder Zeitplan.', currentBase: 'Aktuelle Grundlage'
    },
    it: {
        resources: 'Risorse', how: 'Come costruiamo Luneta', caseStudy: 'Caso di studio tecnico', roadmap: 'Roadmap pubblica',
        privacy: 'Informativa sulla privacy', accessibility: 'Accessibilità', available: 'Disponibile', evolving: 'In evoluzione', exploring: 'In esplorazione',
        direction: 'Questa roadmap comunica una direzione, non un impegno su ambito o tempi.', currentBase: 'Base attuale'
    }
};

const translations = {
    en: {
        concept: 'How we are building emotionally safe technology to bring children and their support networks closer.',
        howIntro: 'The stack matters because of the choices it enables: clear roles, restrained data use and a calm experience that can grow across languages.',
        caseTitle: 'Building a privacy-conscious emotional wellness app for families with SwiftUI and Firebase',
        caseIntro: 'A technical case study about designing family software around role boundaries, data minimization and responsible lifecycle management.',
        roadmapIntro: 'A public view of the product themes guiding Luneta, using cautious states and no invented delivery dates.',
        roles: { title: 'Three roles, deliberate boundaries', intro: 'Each person sees an experience shaped for their responsibility. Access is resolved before the app presents role-specific flows.', child: ['Child', 'Records feelings and chooses how to express them inside a guardian-managed family space.'], guardian: ['Guardian', 'Creates and manages the family space, child profiles and the people invited to support them.'], supporter: ['Supporter', 'Participates through a limited support experience, without inheriting guardian controls.'], label: 'Role boundary diagram' },
        howSections: [
            ['A native foundation for calm interactions', 'SwiftUI and MVVM keep presentation separate from product logic. Swift Concurrency makes asynchronous work easier to follow, while @Observable keeps shared state explicit. For a family product, that clarity reduces the chance that one role’s state leaks into another role’s experience.'],
            ['Identity before access', 'Firebase Authentication and Google Sign-In establish identity; Luneta then resolves whether that account acts as a child, guardian or supporter. Authentication proves who signed in. Role resolution determines what that person may see and do.'],
            ['Synchronization with a smaller data footprint', 'Cloud Firestore synchronizes the emotional check-ins and support messages that need to move between authorized experiences. Profile photos and voice-note files remain on the device where applicable, keeping media out of the shared database.'],
            ['Signals without turning feelings into metrics', 'Notifications help a support network respond at useful moments. Firebase Analytics is optional and limited to technical product signals; emotional content should not become an analytics payload.'],
            ['Localization is architecture', 'English and Brazilian Portuguese were part of the original foundation. The same structure now supports Portuguese from Portugal, Spanish for Spain and Mexico, French, German and Italian, so language is part of navigation, content and release validation rather than an afterthought.'],
            ['Publishing the experience people actually read', 'Fastlane supports localized screenshots, TestFlight and App Store delivery. Automation makes it practical to verify each language consistently while keeping review and release decisions human-controlled.'],
            ['A design system with room to breathe', 'Shared color, spacing and component decisions create a gentle, recognizable interface. Typography establishes a clear reading rhythm; semantic structure, contrast, focus states, Dynamic Type-aware app layouts and reduced motion support make accessibility a product requirement.'],
            ['Privacy as a product boundary', 'Luneta minimizes collected data, separates family roles and avoids presenting emotional information outside its intended context. The goal is not an absolute security claim; it is a set of understandable boundaries that can be reviewed and improved.']
        ],
        caseSections: [
            ['What exists today', 'The product has role-aware account resolution, different onboarding paths, emotional check-ins, support messages, authentication, Firestore synchronization, notifications, localization and an automated App Store publishing workflow. Local profile-photo and voice-note files remain on the device where applicable.'],
            ['Resolve the role safely', 'A signed-in identity is not enough to choose a screen. Luneta resolves the account role and only then enters the child, guardian or supporter flow. Ambiguous or incomplete account state is handled as a state to resolve, not as permission to guess.'],
            ['Onboarding follows responsibility', 'A guardian needs to establish and manage the family space. A child needs a guided, low-pressure path. A supporter needs a narrower invitation-based context. Separate onboarding avoids teaching every user about controls they should never receive.'],
            ['Synchronize meaning, not every file', 'Firestore carries the structured information needed across authorized devices, including emotion entries and support messages. Media that does not need shared synchronization can remain local, reducing the amount of child-related data sent to cloud services.'],
            ['Listeners have an owner and an ending', 'Real-time listeners are useful only while their screen or model needs updates. The architecture treats listener registration as a lifecycle responsibility: replace stale listeners when context changes and remove them when the owner ends.'],
            ['Localization from the first release', 'Copy, navigation and release assets are designed to vary by language. That affects layout, accessibility labels, screenshots and validation—not only string translation.'],
            ['Automate repetition, keep judgment human', 'Fastlane standardizes localized screenshots, TestFlight builds and App Store uploads. Release and review remain explicit human decisions; automation reduces inconsistency without deciding when to publish.'],
            ['Privacy decisions around children’s data', 'The working principle is minimization: collect what the family experience needs, keep role boundaries understandable and avoid placing emotional content in diagnostics or analytics. This describes an architectural direction, not a legal certification or absolute guarantee.'],
            ['Practices in evolution', 'Authorization boundaries, lifecycle cleanup, accessibility checks, localization coverage and release validation are continuously reviewed as the product grows. They are ongoing engineering practices rather than finished claims.']
        ],
        roadmap: [
            ['Emotional check-ins', 'A clear, low-pressure way for children to recognize and record feelings.', 'available'], ['Support network', 'Role-aware messages and participation around the child’s family space.', 'evolving'], ['Achievements and positive habits', 'Gentle encouragement that avoids guilt or punishment.', 'evolving'], ['Insights for guardians', 'Useful context for conversations without reducing emotions to scores.', 'exploring'], ['Accessibility and inclusion', 'Readable, navigable experiences across abilities, devices and languages.', 'evolving'], ['New forms of expression', 'Additional safe ways for children to communicate beyond typed text.', 'exploring'], ['Privacy and security', 'Data minimization, role boundaries and careful review as continuing work.', 'evolving']
        ],
        changelog: ['Role-specific experiences for children, guardians and supporters', 'Emotional check-ins and support messaging', 'Localized website and product foundations across all supported languages', 'Privacy controls, optional analytics and local handling of applicable media', 'Automated localized screenshots and App Store delivery workflow']
    },
    pt: {
        concept: 'Como estamos construindo tecnologia emocionalmente segura para aproximar crianças e suas redes de apoio.',
        howIntro: 'A stack importa pelas escolhas que viabiliza: papéis claros, uso contido de dados e uma experiência calma que pode crescer em vários idiomas.',
        caseTitle: 'Construindo um app de bem-estar emocional para famílias, consciente da privacidade, com SwiftUI e Firebase',
        caseIntro: 'Um estudo de caso técnico sobre software familiar orientado por limites de papéis, minimização de dados e gestão responsável do ciclo de vida.',
        roadmapIntro: 'Uma visão pública dos temas que orientam o Luneta, com estados prudentes e sem datas de entrega inventadas.',
        roles: { title: 'Três papéis, fronteiras deliberadas', intro: 'Cada pessoa encontra uma experiência moldada à sua responsabilidade. O acesso é resolvido antes de o app apresentar os fluxos específicos.', child: ['Criança', 'Registra sentimentos e escolhe como se expressar dentro de um espaço familiar gerenciado pelo responsável.'], guardian: ['Responsável', 'Cria e gerencia o espaço familiar, os perfis infantis e as pessoas convidadas para apoiar.'], supporter: ['Apoiador', 'Participa por uma experiência de apoio limitada, sem herdar controles do responsável.'], label: 'Diagrama das fronteiras entre papéis' },
        howSections: [
            ['Uma base nativa para interações calmas', 'SwiftUI e MVVM separam apresentação e lógica de produto. Swift Concurrency torna o trabalho assíncrono mais legível, enquanto @Observable explicita o estado compartilhado. Essa clareza ajuda a impedir que o estado de um papel apareça na experiência de outro.'],
            ['Identidade antes do acesso', 'Firebase Authentication e login com Google estabelecem a identidade; o Luneta então resolve se a conta atua como criança, responsável ou apoiador. Autenticação confirma quem entrou. A resolução de papel define o que essa pessoa pode ver e fazer.'],
            ['Sincronização com uma pegada menor de dados', 'Cloud Firestore sincroniza check-ins emocionais e mensagens de apoio que precisam circular entre experiências autorizadas. Fotos de perfil e arquivos de áudio permanecem no dispositivo quando aplicável, fora do banco compartilhado.'],
            ['Sinais sem transformar sentimentos em métricas', 'Notificações ajudam a rede de apoio a responder em momentos úteis. Firebase Analytics é opcional e limitado a sinais técnicos do produto; conteúdo emocional não deve virar payload de analytics.'],
            ['Localização é arquitetura', 'Inglês e português brasileiro fizeram parte da base original. A mesma estrutura hoje atende português de Portugal, espanhol da Espanha e do México, francês, alemão e italiano. Idioma faz parte da navegação, conteúdo e validação de publicação.'],
            ['Publicar a experiência que as pessoas realmente leem', 'Fastlane apoia screenshots localizados, TestFlight e entrega na App Store. A automação torna viável verificar cada idioma com consistência, mantendo revisão e lançamento sob decisão humana.'],
            ['Um design system com espaço para respirar', 'Cores, espaçamentos e componentes compartilhados criam uma interface gentil e reconhecível. Tipografia, estrutura semântica, contraste, foco, layouts compatíveis com texto ampliado e movimento reduzido tornam acessibilidade um requisito do produto.'],
            ['Privacidade como fronteira do produto', 'O Luneta minimiza dados coletados, separa papéis familiares e evita apresentar informações emocionais fora do contexto pretendido. Não é uma promessa absoluta de segurança, mas um conjunto de limites compreensíveis, revisáveis e evolutivos.']
        ],
        caseSections: [
            ['O que existe hoje', 'O produto possui resolução de contas por papel, onboardings distintos, check-ins emocionais, mensagens de apoio, autenticação, sincronização com Firestore, notificações, localização e automação para publicação na App Store. Fotos de perfil e áudios locais permanecem no dispositivo quando aplicável.'],
            ['Resolver o papel com segurança', 'Uma identidade autenticada não basta para escolher uma tela. O Luneta resolve o papel da conta e só então entra no fluxo de criança, responsável ou apoiador. Um estado ambíguo ou incompleto precisa ser resolvido, nunca interpretado como permissão.'],
            ['Onboarding acompanha responsabilidade', 'O responsável estabelece e gerencia o espaço familiar. A criança precisa de um caminho guiado e sem pressão. O apoiador recebe um contexto mais restrito, baseado em convite. Separar os fluxos evita ensinar controles que aquela pessoa nunca deveria receber.'],
            ['Sincronizar significado, não todo arquivo', 'Firestore transporta informações estruturadas necessárias entre dispositivos autorizados, como registros emocionais e mensagens. Mídia que não precisa ser compartilhada pode ficar local, reduzindo dados infantis enviados a serviços de nuvem.'],
            ['Listeners têm dono e encerramento', 'Listeners em tempo real só são úteis enquanto uma tela ou modelo precisa de atualizações. O registro é uma responsabilidade de ciclo de vida: listeners antigos são substituídos quando o contexto muda e removidos quando o proprietário termina.'],
            ['Localização desde a primeira versão', 'Textos, navegação e materiais de publicação foram pensados para variar por idioma. Isso afeta layout, labels de acessibilidade, screenshots e validação, não apenas tradução de strings.'],
            ['Automatizar repetição, manter julgamento humano', 'Fastlane padroniza screenshots localizados, builds no TestFlight e uploads para a App Store. Revisão e lançamento continuam decisões humanas explícitas.'],
            ['Decisões de privacidade sobre dados infantis', 'O princípio é minimização: coletar o necessário, manter fronteiras de papéis compreensíveis e não colocar conteúdo emocional em diagnósticos ou analytics. É uma direção arquitetural, não certificação jurídica ou garantia absoluta.'],
            ['Práticas em evolução', 'Limites de autorização, encerramento de listeners, acessibilidade, cobertura de localização e validação de releases são revistos continuamente. São práticas de engenharia em andamento, não alegações concluídas.']
        ],
        roadmap: [
            ['Check-ins emocionais', 'Um caminho claro e sem pressão para a criança reconhecer e registrar sentimentos.', 'available'], ['Rede de apoio', 'Mensagens e participação orientadas por papéis no espaço familiar da criança.', 'evolving'], ['Conquistas e hábitos positivos', 'Incentivo gentil, sem culpa ou punição.', 'evolving'], ['Insights para responsáveis', 'Contexto útil para conversas sem reduzir emoções a notas.', 'exploring'], ['Acessibilidade e inclusão', 'Experiências legíveis e navegáveis entre habilidades, dispositivos e idiomas.', 'evolving'], ['Novas formas de expressão', 'Outras maneiras seguras de a criança se comunicar além de texto digitado.', 'exploring'], ['Privacidade e segurança', 'Minimização de dados, fronteiras de papéis e revisão cuidadosa como trabalho contínuo.', 'evolving']
        ],
        changelog: ['Experiências específicas para criança, responsável e apoiador', 'Check-ins emocionais e mensagens de apoio', 'Bases localizadas do produto e do website em todos os idiomas suportados', 'Controles de privacidade, analytics opcional e mídia aplicável mantida localmente', 'Fluxo automatizado de screenshots localizados e entrega na App Store']
    }
};

const languageAdaptations = {
    'pt-pt': { from: 'pt', replacements: [['Construindo', 'A construir'], ['app', 'aplicação'], ['responsável', 'responsável'], ['gerencia', 'gere'], ['arquivos', 'ficheiros'], ['telas', 'ecrãs'], ['prints', 'capturas']] },
    es: { concept: 'Cómo construimos tecnología emocionalmente segura para acercar a los niños a sus redes de apoyo.', caseTitle: 'Cómo crear una app de bienestar emocional para familias, consciente de la privacidad, con SwiftUI y Firebase' },
    'es-mx': { concept: 'Cómo construimos tecnología emocionalmente segura para acercar a niñas y niños a sus redes de apoyo.', caseTitle: 'Cómo crear una app de bienestar emocional para familias, consciente de la privacidad, con SwiftUI y Firebase' },
    fr: { concept: 'Comment nous construisons une technologie émotionnellement sûre pour rapprocher les enfants de leur réseau de soutien.', caseTitle: 'Créer avec SwiftUI et Firebase une application de bien-être émotionnel attentive à la vie privée des familles' },
    de: { concept: 'Wie wir emotional sichere Technologie entwickeln, die Kinder und ihre Unterstützungsnetzwerke näher zusammenbringt.', caseTitle: 'Eine datenschutzbewusste App für das emotionale Wohlbefinden von Familien mit SwiftUI und Firebase entwickeln' },
    it: { concept: 'Come costruiamo una tecnologia emotivamente sicura per avvicinare i bambini alle loro reti di supporto.', caseTitle: 'Creare con SwiftUI e Firebase un’app per il benessere emotivo delle famiglie attenta alla privacy' }
};

const localizedBodies = {
    es: {
        roles: { title: 'Tres roles, límites deliberados', intro: 'Cada persona encuentra una experiencia adaptada a su responsabilidad. El acceso se resuelve antes de mostrar los flujos específicos.', child: ['Niño o niña', 'Registra emociones y elige cómo expresarse dentro de un espacio familiar gestionado por la persona responsable.'], guardian: ['Responsable', 'Crea y gestiona el espacio familiar, los perfiles infantiles y las personas invitadas a apoyar.'], supporter: ['Persona de apoyo', 'Participa mediante una experiencia limitada, sin heredar los controles de la persona responsable.'], label: 'Diagrama de límites entre roles' },
        howSections: [
            ['Una base nativa para interacciones serenas', 'SwiftUI y MVVM separan la presentación de la lógica del producto. Swift Concurrency facilita seguir el trabajo asíncrono y @Observable hace explícito el estado compartido. Esta claridad ayuda a evitar que el estado de un rol aparezca en la experiencia de otro.'],
            ['La identidad antes que el acceso', 'Firebase Authentication y el inicio de sesión con Google establecen la identidad; después, Luneta resuelve si la cuenta actúa como niño, responsable o persona de apoyo. Autenticar confirma quién ha accedido. Resolver el rol define qué puede ver y hacer.'],
            ['Sincronización con menos datos', 'Cloud Firestore sincroniza los registros emocionales y mensajes de apoyo que deben circular entre experiencias autorizadas. Las fotos de perfil y los archivos de voz permanecen en el dispositivo cuando corresponde, fuera de la base de datos compartida.'],
            ['Señales sin convertir emociones en métricas', 'Las notificaciones ayudan a la red de apoyo a responder en momentos útiles. Firebase Analytics es opcional y se limita a señales técnicas del producto; el contenido emocional no debe convertirse en datos analíticos.'],
            ['La localización es arquitectura', 'El inglés y el portugués de Brasil formaron parte de la base original. La misma estructura admite hoy portugués de Portugal, español de España y México, francés, alemán e italiano. El idioma forma parte de la navegación, el contenido y la validación de cada publicación.'],
            ['Publicar la experiencia que las personas leen', 'Fastlane facilita capturas localizadas, TestFlight y la entrega en App Store. La automatización permite revisar cada idioma de manera uniforme, mientras la revisión y el lanzamiento siguen bajo decisión humana.'],
            ['Un sistema de diseño con espacio para respirar', 'Colores, espaciado y componentes compartidos crean una interfaz amable y reconocible. La tipografía, la estructura semántica, el contraste, el foco, el texto ampliado y el movimiento reducido convierten la accesibilidad en un requisito del producto.'],
            ['La privacidad como límite del producto', 'Luneta minimiza los datos recopilados, separa los roles familiares y evita mostrar información emocional fuera de su contexto. No es una promesa absoluta de seguridad, sino un conjunto de límites comprensibles que puede revisarse y mejorar.']
        ],
        caseSections: [
            ['Lo que existe hoy', 'El producto cuenta con resolución de cuentas por rol, incorporaciones distintas, registros emocionales, mensajes de apoyo, autenticación, sincronización con Firestore, notificaciones, localización y automatización para App Store. Las fotos de perfil y notas de voz permanecen en el dispositivo cuando corresponde.'],
            ['Resolver el rol de forma segura', 'Una identidad autenticada no basta para elegir una pantalla. Luneta resuelve el rol de la cuenta y solo entonces inicia el flujo infantil, de responsable o de apoyo. Un estado ambiguo o incompleto debe resolverse, nunca interpretarse como permiso.'],
            ['La incorporación sigue la responsabilidad', 'La persona responsable establece y gestiona el espacio familiar. El niño necesita un camino guiado y sin presión. La persona de apoyo recibe un contexto más limitado, basado en invitación. Separar estos recorridos evita conceder o enseñar controles inadecuados.'],
            ['Sincronizar significado, no todos los archivos', 'Firestore transporta la información estructurada necesaria entre dispositivos autorizados, como emociones y mensajes. Los medios que no necesitan compartirse pueden seguir locales, reduciendo los datos infantiles enviados a servicios en la nube.'],
            ['Los listeners tienen propietario y final', 'Los listeners en tiempo real solo son útiles mientras una pantalla o modelo necesita cambios. Su registro forma parte del ciclo de vida: se sustituyen al cambiar el contexto y se eliminan cuando termina su propietario.'],
            ['Localización desde el principio', 'Textos, navegación y materiales de publicación se diseñan para variar por idioma. Esto afecta al diseño, las etiquetas accesibles, las capturas y la validación, no solo a la traducción.'],
            ['Automatizar la repetición, mantener el criterio humano', 'Fastlane estandariza capturas localizadas, compilaciones de TestFlight y cargas en App Store. La revisión y el lanzamiento siguen siendo decisiones humanas explícitas.'],
            ['Privacidad de los datos infantiles', 'El principio es minimizar: recopilar lo necesario, mantener comprensibles los límites de rol y excluir contenido emocional de diagnósticos y analítica. Es una dirección arquitectónica, no una certificación legal ni una garantía absoluta.'],
            ['Prácticas en evolución', 'Los límites de autorización, el cierre de listeners, la accesibilidad, la cobertura lingüística y la validación de entregas se revisan de forma continua. Son prácticas de ingeniería en curso.']
        ],
        roadmap: [['Registros emocionales', 'Una forma clara y sin presión de reconocer y registrar emociones.', 'available'], ['Red de apoyo', 'Mensajes y participación según el rol dentro del espacio familiar.', 'evolving'], ['Logros y hábitos positivos', 'Motivación amable, sin culpa ni castigo.', 'evolving'], ['Información para responsables', 'Contexto útil para conversar sin reducir las emociones a puntuaciones.', 'exploring'], ['Accesibilidad e inclusión', 'Experiencias legibles y navegables entre capacidades, dispositivos e idiomas.', 'evolving'], ['Nuevas formas de expresión', 'Más maneras seguras de comunicarse, además del texto escrito.', 'exploring'], ['Privacidad y seguridad', 'Minimización de datos, límites de rol y revisión cuidadosa como trabajo continuo.', 'evolving']],
        changelog: ['Experiencias específicas para niños, responsables y personas de apoyo', 'Registros emocionales y mensajes de apoyo', 'Bases localizadas del producto y el sitio en todos los idiomas compatibles', 'Controles de privacidad, analítica opcional y medios aplicables gestionados localmente', 'Flujo automatizado de capturas localizadas y entrega en App Store']
    },
    fr: {
        roles: { title: 'Trois rôles, des frontières délibérées', intro: 'Chaque personne accède à une expérience adaptée à sa responsabilité. Le rôle est résolu avant l’affichage des parcours dédiés.', child: ['Enfant', 'Note ses émotions et choisit comment les exprimer dans un espace familial géré par un responsable.'], guardian: ['Responsable', 'Crée et gère l’espace familial, les profils enfants et les personnes invitées à les soutenir.'], supporter: ['Soutien', 'Participe dans un cadre limité, sans disposer des contrôles du responsable.'], label: 'Schéma des frontières entre les rôles' },
        howSections: [
            ['Une base native pour des interactions sereines', 'SwiftUI et MVVM séparent la présentation de la logique produit. Swift Concurrency clarifie les tâches asynchrones et @Observable rend l’état partagé explicite. Cette lisibilité limite le risque qu’un rôle empiète sur l’expérience d’un autre.'],
            ['L’identité avant l’accès', 'Firebase Authentication et la connexion Google établissent l’identité. Luneta détermine ensuite si le compte agit comme enfant, responsable ou soutien. L’authentification confirme qui est connecté ; la résolution du rôle détermine ce qui est visible et permis.'],
            ['Synchroniser avec une empreinte de données réduite', 'Cloud Firestore synchronise les relevés émotionnels et messages de soutien nécessaires entre les expériences autorisées. Les photos de profil et fichiers vocaux restent sur l’appareil lorsque cela s’applique, hors de la base partagée.'],
            ['Des signaux sans transformer les émotions en métriques', 'Les notifications aident le réseau de soutien à répondre au bon moment. Firebase Analytics est facultatif et limité aux signaux techniques ; le contenu émotionnel ne doit pas devenir une donnée analytique.'],
            ['La localisation fait partie de l’architecture', 'L’anglais et le portugais du Brésil appartiennent au socle d’origine. La même structure prend désormais en charge le portugais du Portugal, l’espagnol d’Espagne et du Mexique, le français, l’allemand et l’italien.'],
            ['Publier l’expérience réellement lue', 'Fastlane facilite les captures localisées, TestFlight et la livraison App Store. L’automatisation rend chaque langue vérifiable avec cohérence, tandis que la revue et la publication restent des décisions humaines.'],
            ['Un système de design qui laisse respirer', 'Couleurs, espacements et composants partagés donnent une interface douce et reconnaissable. Typographie, structure sémantique, contraste, focus, texte agrandi et réduction des animations font de l’accessibilité une exigence produit.'],
            ['La vie privée comme frontière produit', 'Luneta minimise les données collectées, sépare les rôles familiaux et évite d’exposer les informations émotionnelles hors contexte. Ce n’est pas une promesse absolue, mais un ensemble de limites compréhensibles et perfectibles.']
        ],
        caseSections: [
            ['Ce qui existe aujourd’hui', 'Le produit propose une résolution des comptes par rôle, des parcours d’accueil distincts, des relevés émotionnels, des messages de soutien, l’authentification, la synchronisation Firestore, les notifications, la localisation et l’automatisation App Store. Les médias concernés restent locaux.'],
            ['Résoudre le rôle en toute sûreté', 'Une identité authentifiée ne suffit pas à choisir un écran. Luneta résout le rôle du compte avant d’ouvrir le parcours enfant, responsable ou soutien. Un état ambigu ou incomplet doit être résolu, jamais pris pour une autorisation.'],
            ['Un accueil adapté à la responsabilité', 'Le responsable établit et gère l’espace familial. L’enfant a besoin d’un chemin guidé sans pression. Le soutien reçoit un contexte plus limité, fondé sur une invitation. Ces parcours séparés n’exposent pas de contrôles inappropriés.'],
            ['Synchroniser le sens, pas chaque fichier', 'Firestore transporte les informations structurées nécessaires entre appareils autorisés, notamment émotions et messages. Les médias sans besoin de partage peuvent rester locaux, réduisant les données d’enfants envoyées dans le cloud.'],
            ['Chaque listener a un propriétaire et une fin', 'Un listener temps réel n’est utile que tant que son écran ou modèle attend des changements. Son inscription relève du cycle de vie : remplacement lors d’un changement de contexte, suppression lorsque son propriétaire disparaît.'],
            ['La localisation dès le départ', 'Textes, navigation et supports de publication sont conçus pour varier selon la langue. Cela touche la mise en page, les libellés accessibles, les captures et la validation, pas uniquement la traduction.'],
            ['Automatiser la répétition, garder le jugement humain', 'Fastlane standardise captures localisées, builds TestFlight et envois App Store. La revue et la sortie restent des décisions humaines explicites.'],
            ['Décisions de confidentialité pour les données des enfants', 'Le principe est la minimisation : ne collecter que le nécessaire, garder les frontières de rôles lisibles et exclure le contenu émotionnel des diagnostics et analyses. Ce n’est ni une certification juridique ni une garantie absolue.'],
            ['Des pratiques en évolution', 'Autorisations, nettoyage des listeners, accessibilité, couverture linguistique et validation des sorties sont réévalués continuellement. Ce sont des pratiques d’ingénierie en cours.']
        ],
        roadmap: [['Relevés émotionnels', 'Une manière claire et sans pression de reconnaître et noter ses émotions.', 'available'], ['Réseau de soutien', 'Messages et participation adaptés au rôle dans l’espace familial.', 'evolving'], ['Réussites et habitudes positives', 'Un encouragement doux, sans culpabilité ni punition.', 'evolving'], ['Repères pour les responsables', 'Un contexte utile pour dialoguer sans réduire les émotions à des scores.', 'exploring'], ['Accessibilité et inclusion', 'Des expériences lisibles et navigables quels que soient capacités, appareils et langues.', 'evolving'], ['Nouvelles formes d’expression', 'D’autres moyens sûrs de communiquer au-delà du texte saisi.', 'exploring'], ['Vie privée et sécurité', 'Minimisation des données, frontières de rôles et revue attentive en continu.', 'evolving']],
        changelog: ['Expériences dédiées aux enfants, responsables et soutiens', 'Relevés émotionnels et messages de soutien', 'Socle produit et site localisé dans toutes les langues prises en charge', 'Contrôles de confidentialité, analyse facultative et médias concernés conservés localement', 'Flux automatisé de captures localisées et de livraison App Store']
    },
    de: {
        roles: { title: 'Drei Rollen, bewusst gesetzte Grenzen', intro: 'Jede Person erhält eine ihrer Verantwortung entsprechende Erfahrung. Die Rolle wird geklärt, bevor der passende Ablauf erscheint.', child: ['Kind', 'Hält Gefühle fest und wählt innerhalb eines von Sorgeberechtigten verwalteten Familienraums eine Ausdrucksform.'], guardian: ['Sorgeberechtigte Person', 'Erstellt und verwaltet Familienraum, Kinderprofile und eingeladene unterstützende Personen.'], supporter: ['Unterstützende Person', 'Nimmt in einem begrenzten Unterstützungsbereich teil, ohne Verwaltungsrechte zu erhalten.'], label: 'Diagramm der Grenzen zwischen den Rollen' },
        howSections: [
            ['Eine native Grundlage für ruhige Interaktionen', 'SwiftUI und MVVM trennen Darstellung und Produktlogik. Swift Concurrency macht asynchrone Abläufe nachvollziehbar, @Observable gemeinsamen Zustand ausdrücklich sichtbar. Diese Klarheit verhindert, dass der Zustand einer Rolle in eine andere Erfahrung gelangt.'],
            ['Identität vor Zugriff', 'Firebase Authentication und Google-Anmeldung stellen die Identität fest. Danach klärt Luneta, ob das Konto als Kind, sorgeberechtigte oder unterstützende Person handelt. Authentifizierung sagt, wer angemeldet ist; die Rollenauflösung bestimmt Sichtbarkeit und Befugnisse.'],
            ['Synchronisierung mit kleinerem Datenumfang', 'Cloud Firestore synchronisiert emotionale Check-ins und Unterstützungsnachrichten zwischen berechtigten Erfahrungen. Profilfotos und Sprachdateien bleiben, soweit zutreffend, auf dem Gerät und außerhalb der gemeinsamen Datenbank.'],
            ['Signale, ohne Gefühle zu Kennzahlen zu machen', 'Benachrichtigungen helfen dem Netzwerk, zu sinnvollen Zeitpunkten zu reagieren. Firebase Analytics ist optional und auf technische Produktsignale begrenzt; emotionale Inhalte gehören nicht in Analysedaten.'],
            ['Lokalisierung ist Architektur', 'Englisch und brasilianisches Portugiesisch gehörten zur ursprünglichen Basis. Dieselbe Struktur unterstützt heute Portugiesisch aus Portugal, Spanisch für Spanien und Mexiko, Französisch, Deutsch und Italienisch. Sprache prägt Navigation, Inhalt und Release-Prüfung.'],
            ['Die tatsächlich gelesene Erfahrung veröffentlichen', 'Fastlane unterstützt lokalisierte Screenshots, TestFlight und App-Store-Auslieferung. Automatisierung ermöglicht konsistente Sprachprüfungen; Review und Veröffentlichung bleiben bewusste menschliche Entscheidungen.'],
            ['Ein Designsystem mit Raum', 'Gemeinsame Farben, Abstände und Komponenten schaffen eine sanfte, wiedererkennbare Oberfläche. Typografie, Semantik, Kontrast, Fokus, größere Schrift und reduzierte Bewegung machen Barrierefreiheit zur Produktanforderung.'],
            ['Datenschutz als Produktgrenze', 'Luneta minimiert erhobene Daten, trennt Familienrollen und zeigt emotionale Informationen nicht außerhalb ihres Kontexts. Das ist keine absolute Sicherheitszusage, sondern ein verständlicher, überprüfbarer Rahmen.']
        ],
        caseSections: [
            ['Was heute vorhanden ist', 'Das Produkt umfasst rollenbezogene Kontoauflösung, unterschiedliche Einstiege, emotionale Check-ins, Unterstützungsnachrichten, Authentifizierung, Firestore-Synchronisierung, Benachrichtigungen, Lokalisierung und App-Store-Automatisierung. Zutreffende Medien bleiben lokal.'],
            ['Die Rolle sicher auflösen', 'Eine authentifizierte Identität reicht nicht zur Bildschirmwahl. Luneta klärt die Kontorolle und öffnet erst dann den Ablauf für Kind, Sorgeberechtigte oder Unterstützende. Mehrdeutiger Zustand muss geklärt werden und gilt niemals als Erlaubnis.'],
            ['Onboarding folgt der Verantwortung', 'Sorgeberechtigte richten den Familienraum ein. Kinder brauchen einen geführten Weg ohne Druck. Unterstützende erhalten einen engeren, einladungsbasierten Kontext. Getrennte Abläufe zeigen niemandem Kontrollen, die nicht zur Rolle gehören.'],
            ['Bedeutung synchronisieren, nicht jede Datei', 'Firestore überträgt notwendige strukturierte Informationen wie Gefühle und Nachrichten zwischen berechtigten Geräten. Medien ohne Freigabebedarf können lokal bleiben und so die in die Cloud gesendeten Kinderdaten reduzieren.'],
            ['Listener haben Eigentümer und Ende', 'Echtzeit-Listener sind nur sinnvoll, solange ein Bildschirm oder Modell Änderungen benötigt. Ihre Registrierung gehört zum Lebenszyklus: bei Kontextwechsel ersetzen, beim Ende des Eigentümers entfernen.'],
            ['Lokalisierung von Anfang an', 'Text, Navigation und Release-Materialien sind sprachabhängig gestaltet. Das betrifft Layout, barrierefreie Beschriftungen, Screenshots und Prüfung – nicht nur Übersetzung.'],
            ['Wiederholung automatisieren, Urteil beim Menschen lassen', 'Fastlane vereinheitlicht lokalisierte Screenshots, TestFlight-Builds und App-Store-Uploads. Review und Veröffentlichung bleiben ausdrückliche menschliche Entscheidungen.'],
            ['Datenschutzentscheidungen bei Kinderdaten', 'Das Prinzip heißt Minimierung: nur Nötiges erfassen, Rollengrenzen verständlich halten und emotionale Inhalte aus Diagnose und Analytics heraushalten. Das ist weder Rechtszertifizierung noch absolute Garantie.'],
            ['Praktiken in Weiterentwicklung', 'Berechtigungen, Listener-Bereinigung, Barrierefreiheit, Sprachabdeckung und Release-Prüfung werden fortlaufend überprüft. Es sind laufende Entwicklungspraktiken.']
        ],
        roadmap: [['Emotionale Check-ins', 'Ein klarer Weg ohne Druck, Gefühle zu erkennen und festzuhalten.', 'available'], ['Unterstützungsnetzwerk', 'Rollenbezogene Nachrichten und Beteiligung im Familienraum.', 'evolving'], ['Erfolge und positive Gewohnheiten', 'Sanfte Ermutigung ohne Schuld oder Strafe.', 'evolving'], ['Einblicke für Sorgeberechtigte', 'Nützlicher Gesprächskontext, ohne Gefühle auf Werte zu reduzieren.', 'exploring'], ['Barrierefreiheit und Inklusion', 'Lesbare, bedienbare Erfahrungen über Fähigkeiten, Geräte und Sprachen hinweg.', 'evolving'], ['Neue Ausdrucksformen', 'Weitere sichere Kommunikationswege neben eingegebenem Text.', 'exploring'], ['Datenschutz und Sicherheit', 'Datenminimierung, Rollengrenzen und sorgfältige Prüfung als dauernde Aufgabe.', 'evolving']],
        changelog: ['Eigene Erfahrungen für Kinder, Sorgeberechtigte und Unterstützende', 'Emotionale Check-ins und Unterstützungsnachrichten', 'Lokalisierte Produkt- und Website-Basis in allen unterstützten Sprachen', 'Datenschutzkontrollen, optionale Analytics und lokale Handhabung zutreffender Medien', 'Automatisierter Ablauf für lokalisierte Screenshots und App-Store-Auslieferung']
    },
    it: {
        roles: { title: 'Tre ruoli, confini intenzionali', intro: 'Ogni persona trova un’esperienza adatta alla propria responsabilità. Il ruolo viene risolto prima di mostrare i flussi dedicati.', child: ['Bambino', 'Registra le emozioni e sceglie come esprimersi in uno spazio familiare gestito dal responsabile.'], guardian: ['Responsabile', 'Crea e gestisce lo spazio familiare, i profili dei bambini e le persone invitate a offrire supporto.'], supporter: ['Persona di supporto', 'Partecipa attraverso un’esperienza limitata, senza ereditare i controlli del responsabile.'], label: 'Diagramma dei confini tra i ruoli' },
        howSections: [
            ['Una base nativa per interazioni serene', 'SwiftUI e MVVM separano presentazione e logica di prodotto. Swift Concurrency rende il lavoro asincrono più leggibile, mentre @Observable esplicita lo stato condiviso. Questa chiarezza aiuta a non portare lo stato di un ruolo nell’esperienza di un altro.'],
            ['L’identità prima dell’accesso', 'Firebase Authentication e l’accesso con Google stabiliscono l’identità; Luneta risolve poi se l’account agisce come bambino, responsabile o persona di supporto. L’autenticazione dice chi è entrato, la risoluzione del ruolo cosa può vedere e fare.'],
            ['Sincronizzazione con meno dati', 'Cloud Firestore sincronizza registrazioni emotive e messaggi di supporto necessari tra esperienze autorizzate. Foto del profilo e file vocali restano sul dispositivo quando applicabile, fuori dal database condiviso.'],
            ['Segnali senza trasformare le emozioni in metriche', 'Le notifiche aiutano la rete di supporto a rispondere nei momenti utili. Firebase Analytics è facoltativo e limitato a segnali tecnici; il contenuto emotivo non deve diventare un dato analitico.'],
            ['La localizzazione è architettura', 'Inglese e portoghese brasiliano facevano parte della base originale. La stessa struttura supporta oggi portoghese del Portogallo, spagnolo di Spagna e Messico, francese, tedesco e italiano. La lingua riguarda navigazione, contenuto e verifica delle pubblicazioni.'],
            ['Pubblicare l’esperienza che le persone leggono', 'Fastlane supporta screenshot localizzati, TestFlight e consegna su App Store. L’automazione rende coerente la verifica di ogni lingua, mentre revisione e pubblicazione restano decisioni umane.'],
            ['Un design system che lascia respirare', 'Colori, spaziature e componenti condivisi creano un’interfaccia gentile e riconoscibile. Tipografia, semantica, contrasto, focus, testo ingrandito e movimento ridotto rendono l’accessibilità un requisito di prodotto.'],
            ['La privacy come confine del prodotto', 'Luneta minimizza i dati raccolti, separa i ruoli familiari ed evita di mostrare informazioni emotive fuori contesto. Non è una promessa assoluta, ma un insieme di limiti comprensibili, verificabili e migliorabili.']
        ],
        caseSections: [
            ['Cosa esiste oggi', 'Il prodotto include risoluzione degli account per ruolo, onboarding distinti, registrazioni emotive, messaggi di supporto, autenticazione, sincronizzazione Firestore, notifiche, localizzazione e automazione App Store. I media applicabili restano locali.'],
            ['Risolvere il ruolo in sicurezza', 'Un’identità autenticata non basta per scegliere una schermata. Luneta risolve il ruolo dell’account e solo allora entra nel flusso di bambino, responsabile o supporto. Uno stato ambiguo o incompleto va risolto, mai interpretato come permesso.'],
            ['L’onboarding segue la responsabilità', 'Il responsabile configura e gestisce lo spazio familiare. Il bambino ha bisogno di un percorso guidato e senza pressione. La persona di supporto riceve un contesto più ristretto, basato su invito. Separare i percorsi evita controlli inappropriati.'],
            ['Sincronizzare il significato, non ogni file', 'Firestore trasporta le informazioni strutturate necessarie tra dispositivi autorizzati, come emozioni e messaggi. I media che non richiedono condivisione possono restare locali, riducendo i dati infantili inviati al cloud.'],
            ['I listener hanno un proprietario e una fine', 'I listener in tempo reale servono solo finché una schermata o un modello attende aggiornamenti. La registrazione è parte del ciclo di vita: sostituirli al cambio di contesto e rimuoverli alla fine del proprietario.'],
            ['Localizzazione fin dall’inizio', 'Testi, navigazione e materiali di pubblicazione sono progettati per variare per lingua. Questo riguarda layout, etichette accessibili, screenshot e verifica, non solo traduzione.'],
            ['Automatizzare la ripetizione, mantenere umano il giudizio', 'Fastlane standardizza screenshot localizzati, build TestFlight e caricamenti App Store. Revisione e rilascio restano decisioni umane esplicite.'],
            ['Decisioni sulla privacy dei dati dei bambini', 'Il principio è minimizzare: raccogliere il necessario, mantenere chiari i confini tra ruoli ed escludere contenuti emotivi da diagnostica e analytics. È una direzione architetturale, non una certificazione legale o garanzia assoluta.'],
            ['Pratiche in evoluzione', 'Autorizzazioni, rimozione dei listener, accessibilità, copertura linguistica e verifica delle release vengono riesaminate continuamente. Sono pratiche ingegneristiche in corso.']
        ],
        roadmap: [['Check-in emotivi', 'Un modo chiaro e senza pressione per riconoscere e registrare le emozioni.', 'available'], ['Rete di supporto', 'Messaggi e partecipazione in base al ruolo nello spazio familiare.', 'evolving'], ['Traguardi e abitudini positive', 'Incoraggiamento gentile, senza colpa o punizione.', 'evolving'], ['Indicazioni per i responsabili', 'Contesto utile per parlare senza ridurre le emozioni a punteggi.', 'exploring'], ['Accessibilità e inclusione', 'Esperienze leggibili e navigabili tra abilità, dispositivi e lingue.', 'evolving'], ['Nuove forme di espressione', 'Altri modi sicuri di comunicare oltre al testo digitato.', 'exploring'], ['Privacy e sicurezza', 'Minimizzazione dei dati, confini tra ruoli e revisione attenta come lavoro continuo.', 'evolving']],
        changelog: ['Esperienze dedicate a bambini, responsabili e persone di supporto', 'Check-in emotivi e messaggi di supporto', 'Base localizzata di prodotto e sito in tutte le lingue supportate', 'Controlli privacy, analytics facoltativo e gestione locale dei media applicabili', 'Flusso automatizzato per screenshot localizzati e consegna su App Store']
    }
};

function translateFromEnglish(locale) {
    const source = structuredClone(translations.en);
    const labels = shared[locale];
    const adaptation = languageAdaptations[locale];
    source.concept = adaptation.concept;
    source.caseTitle = adaptation.caseTitle;
    source.howIntro = {
        es: 'La tecnología importa por las decisiones que permite: roles claros, uso limitado de datos y una experiencia serena que puede crecer en varios idiomas.', 'es-mx': 'La tecnología importa por las decisiones que permite: roles claros, uso limitado de datos y una experiencia tranquila que puede crecer en varios idiomas.', fr: 'La pile technique compte par les choix qu’elle permet : des rôles clairs, un usage limité des données et une expérience sereine, pensée pour plusieurs langues.', de: 'Der technische Aufbau zählt wegen der Entscheidungen, die er ermöglicht: klare Rollen, zurückhaltende Datennutzung und eine ruhige, mehrsprachige Erfahrung.', it: 'La tecnologia conta per le scelte che rende possibili: ruoli chiari, uso contenuto dei dati e un’esperienza serena capace di crescere in più lingue.'
    }[locale];
    source.caseIntro = {
        es: 'Un caso técnico sobre software familiar guiado por límites de roles, minimización de datos y una gestión responsable del ciclo de vida.', 'es-mx': 'Un caso técnico sobre software familiar guiado por límites de roles, minimización de datos y una gestión responsable del ciclo de vida.', fr: 'Une étude technique sur un logiciel familial fondé sur la séparation des rôles, la minimisation des données et une gestion responsable du cycle de vie.', de: 'Eine technische Fallstudie über Familiensoftware mit klaren Rollengrenzen, Datenminimierung und verantwortlichem Lebenszyklusmanagement.', it: 'Un caso tecnico su software familiare guidato da confini tra ruoli, minimizzazione dei dati e gestione responsabile del ciclo di vita.'
    }[locale];
    source.roadmapIntro = labels.direction;
    return source;
}

for (const locale of ['es', 'es-mx', 'fr', 'de', 'it']) translations[locale] = translateFromEnglish(locale);
translations.es = { ...translations.es, ...localizedBodies.es };
translations['es-mx'] = { ...translations['es-mx'], ...localizedBodies.es };
for (const locale of ['fr', 'de', 'it']) translations[locale] = { ...translations[locale], ...localizedBodies[locale] };
translations['pt-pt'] = structuredClone(translations.pt);
translations['pt-pt'].concept = 'Como estamos a construir tecnologia emocionalmente segura para aproximar as crianças das suas redes de apoio.';
translations['pt-pt'].caseTitle = 'Construir uma aplicação de bem-estar emocional para famílias, consciente da privacidade, com SwiftUI e Firebase';

export function getPublishingContent(locale) {
    const content = translations[locale];
    if (!content || !shared[locale]) throw new Error(`Unsupported publishing locale: ${locale}`);
    return { ...content, labels: shared[locale] };
}
