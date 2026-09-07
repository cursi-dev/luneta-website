// Reviewed against the current Luneta implementation; see docs/privacy.md.
export const privacyUpdates = {
  "en": {
    "date": "September 7, 2026",
    "policy": [
      [
        "Purchases, subscriptions and RevenueCat",
        "Luneta uses Apple and RevenueCat to process App Store purchases, validate transactions, restore purchases and determine access to Premium features. RevenueCat processes purchase history and subscription status, including products, transaction identifiers, purchase and expiry dates, renewals and billing issues, for app functionality and subscription analytics. Apple handles payment details; Luneta does not receive card details through this integration.",
        "The app sends the signed-in account identifier to RevenueCat to link purchases and access rights to that account. RevenueCat can also use an anonymous app user identifier before account linking. This information can be linked to your identity through your Luneta account. The integration does not deliberately send names, emails, child profiles, emotional notes or recordings as customer attributes. This processing is separate from optional Firebase Analytics and is not used by Luneta for advertising tracking."
      ],
      [
        "Guided Family Reflection and AI",
        "When available, Guided Family Reflection processes a limited selection of recent check-ins on the device. On compatible devices, it uses Apple’s on-device Foundation Models; if unavailable or generation fails validation, it uses predefined localized content. Luneta does not send reflection inputs or generated text to a hosted AI provider or use Private Cloud Compute for this feature.",
        "The input contains only the app locale, a broad age band and at most seven observations from the previous seven days: emotion category, optional child-selected support intention and a relative period. It excludes names, account identifiers, exact birth dates and timestamps, free-text notes, photos and voice recordings.",
        "Inputs and generated results remain in memory, are not saved as a reflection history or uploaded to Firestore, and are discarded when the experience is closed or reset. Cancelling generation discards pending output. The original check-ins retain their normal storage and deletion rules."
      ],
      [
        "Optional reflection analytics and feature availability",
        "With Analytics consent, the app can send fixed categories about reflection availability, generation outcome, fallback reason, broad response-time range, language group and actions such as helpful, not helpful, dismiss or regenerate. These events contain no reflection inputs, generated text or family identifiers. Disabling Analytics stops these events.",
        "Firebase Remote Config retrieves technical configuration to control feature availability. This network processing is separate from local reflection generation; the app does not include reflection content in configuration requests. Subscription checks and remote configuration may require a connection even though reflection generation is local."
      ],
      [
        "Subscription retention and privacy requests",
        "Deleting the Luneta account or signing out is not a request to cancel an App Store subscription or to erase Apple and RevenueCat purchase records. Purchase records may remain as needed for subscription management, restoration and legal obligations. For access or deletion requests concerning associated purchase data, contact support@helloluneta.app; we may verify identity and coordinate with the relevant provider. These providers may process data internationally under applicable contractual and legal safeguards."
      ]
    ],
    "choices": [
      [
        "Subscriptions and purchase data",
        "Manage or cancel your subscription in Apple’s subscription settings. Use Restore Purchases in Luneta to recover eligible access. Deleting the app or Luneta account does not cancel the subscription. For access or deletion requests involving RevenueCat purchase history or the linked account identifier, contact support@helloluneta.app. Turning off Firebase Analytics does not stop subscription processing."
      ],
      [
        "Guided Family Reflection",
        "Using the reflection feature is optional. Closing or dismissing the experience clears its temporary result; cancelling discards pending generation. The original check-ins remain until deleted separately. In Settings, you can disable optional Analytics, including content-free reflection usage and feedback events. Local generation does not send reflection content to a hosted AI service; Premium checks and feature configuration are separate network operations."
      ]
    ]
  },
  "pt": {
    "date": "7 de setembro de 2026",
    "policy": [
      [
        "Compras, assinaturas e RevenueCat",
        "O Luneta usa Apple e RevenueCat para processar compras na App Store, validar transações, restaurar compras e determinar o acesso aos recursos Premium. O RevenueCat trata histórico de compras e estado das assinaturas, incluindo produtos, identificadores de transação, datas de compra e vencimento, renovações e problemas de cobrança, para funcionalidade do app e análise de assinaturas. A Apple trata os dados de pagamento; o Luneta não recebe dados de cartão por essa integração.",
        "O app envia o identificador da conta conectada ao RevenueCat para vincular compras e direitos de acesso à conta. O RevenueCat também pode usar um identificador anônimo antes dessa vinculação. Essas informações podem ser vinculadas à sua identidade por meio da conta Luneta. A integração não envia deliberadamente nomes, e-mails, perfis infantis, notas emocionais ou gravações como atributos de cliente. Esse tratamento é separado do Firebase Analytics opcional e não é usado pelo Luneta para rastreamento publicitário."
      ],
      [
        "Reflexão Guiada em Família e IA",
        "Quando disponível, a Reflexão Guiada em Família processa no dispositivo uma seleção limitada de registros recentes. Em dispositivos compatíveis, usa o Foundation Models da Apple no próprio aparelho; quando indisponível ou quando a geração não passa pela validação, usa conteúdo predefinido e localizado. O Luneta não envia entradas da reflexão nem textos gerados a um provedor de IA na nuvem e não usa Private Cloud Compute nesse recurso.",
        "A entrada contém apenas o idioma e região do app, uma faixa etária ampla e até sete observações dos últimos sete dias: categoria da emoção, intenção de apoio escolhida opcionalmente pela criança e período relativo. Exclui nomes, identificadores de conta, datas de nascimento e horários exatos, notas livres, fotos e gravações de voz.",
        "Entradas e resultados gerados ficam em memória, não são salvos como histórico de reflexões nem enviados ao Firestore e são descartados ao fechar ou reiniciar a experiência. Cancelar a geração descarta o resultado pendente. Os registros emocionais originais mantêm suas regras normais de armazenamento e exclusão."
      ],
      [
        "Análise opcional da reflexão e disponibilidade",
        "Com consentimento para Analytics, o app pode enviar categorias fixas sobre disponibilidade da reflexão, resultado da geração, motivo do uso de conteúdo alternativo, faixa de tempo de resposta, grupo de idioma e ações como útil, não útil, dispensar ou gerar novamente. Esses eventos não contêm entradas da reflexão, textos gerados nem identificadores da família. Desativar Analytics interrompe esses eventos.",
        "O Firebase Remote Config busca configurações técnicas para controlar a disponibilidade do recurso. Esse processamento em rede é separado da geração local; o app não inclui conteúdo da reflexão nas solicitações de configuração. Verificações de assinatura e configuração remota podem exigir conexão, embora a geração da reflexão seja local."
      ],
      [
        "Retenção de assinaturas e solicitações de privacidade",
        "Excluir a conta Luneta ou sair dela não equivale a cancelar uma assinatura da App Store nem a solicitar a exclusão dos registros de compra da Apple e do RevenueCat. Esses registros podem permanecer conforme necessário para gerenciar assinaturas, restaurar compras e cumprir obrigações legais. Para solicitar acesso ou exclusão de dados de compra associados, escreva para support@helloluneta.app; podemos verificar sua identidade e coordenar a solicitação com o fornecedor responsável. Esses fornecedores podem tratar dados internacionalmente sob as proteções contratuais e legais aplicáveis."
      ]
    ],
    "choices": [
      [
        "Assinaturas e dados de compra",
        "Gerencie ou cancele sua assinatura nos ajustes de assinaturas da Apple. Use Restaurar Compras no Luneta para recuperar acessos elegíveis. Excluir o app ou a conta Luneta não cancela a assinatura. Para solicitar acesso ou exclusão do histórico de compras no RevenueCat ou do identificador de conta vinculado, escreva para support@helloluneta.app. Desativar Firebase Analytics não interrompe o tratamento de assinaturas."
      ],
      [
        "Reflexão Guiada em Família",
        "Usar a reflexão é opcional. Fechar ou dispensar a experiência limpa seu resultado temporário; cancelar descarta a geração pendente. Os registros originais permanecem até serem excluídos separadamente. Em Configurações, você pode desativar Analytics opcional, incluindo eventos de uso e avaliação da reflexão sem conteúdo familiar. A geração local não envia conteúdo da reflexão a um serviço de IA na nuvem; verificações Premium e configurações de disponibilidade são operações de rede separadas."
      ]
    ]
  },
  "pt-pt": {
    "date": "7 de setembro de 2026",
    "policy": [
      [
        "Compras, subscrições e RevenueCat",
        "O Luneta utiliza a Apple e o RevenueCat para processar compras na App Store, validar transações, restaurar compras e determinar o acesso às funcionalidades Premium. O RevenueCat trata o histórico de compras e o estado das subscrições, incluindo produtos, identificadores de transação, datas de compra e validade, renovações e problemas de faturação, para o funcionamento da aplicação e análise de subscrições. A Apple trata os dados de pagamento; o Luneta não recebe dados de cartão através desta integração.",
        "A aplicação envia o identificador da conta com sessão iniciada ao RevenueCat para associar compras e direitos de acesso à conta. O RevenueCat também pode utilizar um identificador anónimo antes dessa associação. Estas informações podem ser associadas à sua identidade através da conta Luneta. A integração não envia deliberadamente nomes, e-mails, perfis infantis, notas emocionais ou gravações como atributos de cliente. Este tratamento é separado do Firebase Analytics facultativo e não é utilizado pelo Luneta para rastreio publicitário."
      ],
      [
        "Reflexão Guiada em Família e IA",
        "Quando disponível, a Reflexão Guiada em Família processa no dispositivo uma seleção limitada de registos recentes. Em dispositivos compatíveis, utiliza o Foundation Models da Apple no próprio dispositivo; quando indisponível ou se a geração não passar na validação, utiliza conteúdo predefinido e localizado. O Luneta não envia os dados de entrada da reflexão nem os textos gerados a um fornecedor de IA na nuvem e não utiliza Private Cloud Compute nesta funcionalidade.",
        "Os dados de entrada contêm apenas o idioma e região da aplicação, uma faixa etária ampla e até sete observações dos últimos sete dias: categoria da emoção, intenção de apoio escolhida facultativamente pela criança e período relativo. Excluem nomes, identificadores de conta, datas de nascimento e horas exatas, notas livres, fotografias e gravações de voz.",
        "Os dados de entrada e os resultados gerados permanecem em memória, não são guardados como histórico de reflexões nem enviados ao Firestore e são descartados ao fechar ou reiniciar a experiência. Cancelar a geração descarta o resultado pendente. Os registos emocionais originais mantêm as suas regras normais de armazenamento e eliminação."
      ],
      [
        "Análise facultativa da reflexão e disponibilidade",
        "Com consentimento para Analytics, a aplicação pode enviar categorias fixas sobre disponibilidade da reflexão, resultado da geração, motivo do conteúdo alternativo, intervalo de tempo de resposta, grupo de idioma e ações como útil, não útil, dispensar ou gerar novamente. Estes eventos não contêm dados de entrada da reflexão, textos gerados nem identificadores da família. Desativar Analytics interrompe estes eventos.",
        "O Firebase Remote Config obtém configurações técnicas para controlar a disponibilidade da funcionalidade. Este processamento em rede é separado da geração local; a aplicação não inclui conteúdo da reflexão nos pedidos de configuração. A verificação de subscrições e a configuração remota podem exigir ligação, embora a geração da reflexão seja local."
      ],
      [
        "Conservação de subscrições e pedidos de privacidade",
        "Eliminar a conta Luneta ou terminar sessão não equivale a cancelar uma subscrição da App Store nem a pedir a eliminação dos registos de compra da Apple e do RevenueCat. Estes registos podem permanecer conforme necessário para gerir subscrições, restaurar compras e cumprir obrigações legais. Para pedir acesso ou eliminação de dados de compra associados, escreva para support@helloluneta.app; podemos verificar a sua identidade e coordenar o pedido com o fornecedor responsável. Estes fornecedores podem tratar dados internacionalmente sob as proteções contratuais e legais aplicáveis."
      ]
    ],
    "choices": [
      [
        "Subscrições e dados de compra",
        "Faça a gestão ou cancele a sua subscrição nas definições de subscrições da Apple. Utilize Restaurar Compras no Luneta para recuperar acessos elegíveis. Eliminar a aplicação ou a conta Luneta não cancela a subscrição. Para pedir acesso ou eliminação do histórico de compras no RevenueCat ou do identificador de conta associado, escreva para support@helloluneta.app. Desativar o Firebase Analytics não interrompe o tratamento de subscrições."
      ],
      [
        "Reflexão Guiada em Família",
        "Utilizar a reflexão é facultativo. Fechar ou dispensar a experiência limpa o resultado temporário; cancelar descarta a geração pendente. Os registos originais permanecem até serem eliminados separadamente. Nas Definições, pode desativar Analytics facultativo, incluindo eventos de utilização e avaliação da reflexão sem conteúdo familiar. A geração local não envia conteúdo da reflexão para um serviço de IA na nuvem; verificações Premium e configurações de disponibilidade são operações de rede separadas."
      ]
    ]
  },
  "es": {
    "date": "7 de septiembre de 2026",
    "policy": [
      [
        "Compras, suscripciones y RevenueCat",
        "Luneta utiliza Apple y RevenueCat para procesar compras en App Store, validar transacciones, restaurar compras y determinar el acceso a las funciones Premium. RevenueCat trata el historial de compras y el estado de las suscripciones, incluidos productos, identificadores de transacción, fechas de compra y vencimiento, renovaciones y problemas de facturación, para el funcionamiento de la app y el análisis de suscripciones. Apple gestiona los datos de pago; Luneta no recibe datos de tarjetas mediante esta integración.",
        "La app envía el identificador de la cuenta con sesión iniciada a RevenueCat para vincular compras y derechos de acceso a esa cuenta. RevenueCat también puede utilizar un identificador anónimo antes de la vinculación. Estos datos pueden vincularse a tu identidad mediante tu cuenta Luneta. La integración no envía deliberadamente nombres, correos, perfiles infantiles, notas emocionales ni grabaciones como atributos de cliente. Este tratamiento es independiente de Firebase Analytics opcional y Luneta no lo utiliza para rastreo publicitario."
      ],
      [
        "Reflexión Guiada en Familia e IA",
        "Cuando está disponible, la Reflexión Guiada en Familia procesa en el dispositivo una selección limitada de registros recientes. En dispositivos compatibles utiliza Foundation Models de Apple de forma local; si no está disponible o la generación no supera la validación, utiliza contenido predefinido y localizado. Luneta no envía entradas de la reflexión ni textos generados a proveedores de IA en la nube ni utiliza Private Cloud Compute para esta función.",
        "La entrada contiene únicamente el idioma y región de la app, una franja de edad amplia y hasta siete observaciones de los últimos siete días: categoría emocional, intención de apoyo elegida opcionalmente por el menor y período relativo. Excluye nombres, identificadores de cuenta, fechas de nacimiento y horas exactas, notas libres, fotos y grabaciones de voz.",
        "Las entradas y los resultados generados permanecen en memoria, no se guardan como historial de reflexiones ni se envían a Firestore y se descartan al cerrar o reiniciar la experiencia. Cancelar la generación descarta el resultado pendiente. Los registros originales conservan sus reglas habituales de almacenamiento y eliminación."
      ],
      [
        "Analítica opcional de reflexión y disponibilidad",
        "Con consentimiento para Analytics, la app puede enviar categorías fijas sobre disponibilidad, resultado de generación, motivo del contenido alternativo, intervalo de tiempo de respuesta, grupo de idioma y acciones como útil, no útil, descartar o volver a generar. Estos eventos no contienen entradas de reflexión, textos generados ni identificadores familiares. Desactivar Analytics detiene estos eventos.",
        "Firebase Remote Config obtiene configuraciones técnicas para controlar la disponibilidad de la función. Este tratamiento en red es independiente de la generación local; la app no incluye contenido de reflexión en las solicitudes de configuración. Las comprobaciones de suscripciones y la configuración remota pueden requerir conexión aunque la generación sea local."
      ],
      [
        "Conservación de suscripciones y solicitudes de privacidad",
        "Eliminar la cuenta Luneta o cerrar sesión no equivale a cancelar una suscripción de App Store ni a solicitar la eliminación de registros de compra de Apple y RevenueCat. Estos registros pueden conservarse según sea necesario para gestionar suscripciones, restaurar compras y cumplir obligaciones legales. Para solicitar acceso o eliminación de datos de compra asociados, escribe a support@helloluneta.app; podemos verificar tu identidad y coordinar la solicitud con el proveedor correspondiente. Estos proveedores pueden tratar datos internacionalmente con las protecciones contractuales y legales aplicables."
      ]
    ],
    "choices": [
      [
        "Suscripciones y datos de compra",
        "Gestiona o cancela tu suscripción en los ajustes de suscripciones de Apple. Utiliza Restaurar compras en Luneta para recuperar accesos elegibles. Eliminar la app o la cuenta Luneta no cancela la suscripción. Para solicitar acceso o eliminación del historial de compras en RevenueCat o del identificador de cuenta vinculado, escribe a support@helloluneta.app. Desactivar Firebase Analytics no detiene el tratamiento de suscripciones."
      ],
      [
        "Reflexión Guiada en Familia",
        "Usar la reflexión es opcional. Cerrar o descartar la experiencia borra su resultado temporal; cancelar descarta la generación pendiente. Los registros originales permanecen hasta eliminarlos por separado. En Configuración puedes desactivar Analytics opcional, incluidos eventos de uso y valoración de la reflexión sin contenido familiar. La generación local no envía contenido de reflexión a un servicio de IA en la nube; las comprobaciones Premium y la configuración son operaciones de red independientes."
      ]
    ]
  },
  "fr": {
    "date": "7 septembre 2026",
    "policy": [
      [
        "Achats, abonnements et RevenueCat",
        "Luneta utilise Apple et RevenueCat pour traiter les achats App Store, valider les transactions, restaurer les achats et déterminer l’accès aux fonctionnalités Premium. RevenueCat traite l’historique des achats et l’état des abonnements, notamment les produits, identifiants de transaction, dates d’achat et d’expiration, renouvellements et problèmes de facturation, pour le fonctionnement de l’app et l’analyse des abonnements. Apple gère les données de paiement ; Luneta ne reçoit pas de données de carte via cette intégration.",
        "L’app transmet l’identifiant du compte connecté à RevenueCat pour y associer les achats et droits d’accès. RevenueCat peut aussi utiliser un identifiant anonyme avant cette association. Ces informations peuvent être reliées à votre identité par votre compte Luneta. L’intégration ne transmet délibérément ni noms, ni e-mails, ni profils enfants, ni notes émotionnelles, ni enregistrements comme attributs client. Ce traitement est distinct de Firebase Analytics facultatif et n’est pas utilisé par Luneta pour le suivi publicitaire."
      ],
      [
        "Réflexion guidée en famille et IA",
        "Lorsqu’elle est disponible, la Réflexion guidée en famille traite sur l’appareil une sélection limitée de bilans récents. Sur les appareils compatibles, elle utilise Foundation Models d’Apple localement ; si ce service est indisponible ou si la génération échoue à la validation, elle utilise du contenu prédéfini et localisé. Luneta n’envoie ni les données d’entrée ni les textes générés à un fournisseur d’IA dans le cloud et n’utilise pas Private Cloud Compute pour cette fonctionnalité.",
        "Les données d’entrée comprennent uniquement la langue et la région de l’app, une tranche d’âge large et jusqu’à sept observations des sept derniers jours : catégorie émotionnelle, intention de soutien éventuellement choisie par l’enfant et période relative. Elles excluent noms, identifiants de compte, dates de naissance et heures exactes, notes libres, photos et enregistrements vocaux.",
        "Les données d’entrée et résultats restent en mémoire, ne sont pas enregistrés dans un historique de réflexions ni envoyés à Firestore, et sont supprimés à la fermeture ou réinitialisation de l’expérience. Annuler la génération écarte le résultat en cours. Les bilans d’origine conservent leurs règles habituelles de stockage et de suppression."
      ],
      [
        "Analyse facultative de la réflexion et disponibilité",
        "Avec le consentement Analytics, l’app peut envoyer des catégories fixes sur la disponibilité, le résultat de génération, la raison du contenu alternatif, une plage de temps de réponse, le groupe linguistique et des actions comme utile, inutile, ignorer ou régénérer. Ces événements ne contiennent ni données d’entrée, ni textes générés, ni identifiants familiaux. Désactiver Analytics arrête ces événements.",
        "Firebase Remote Config récupère des paramètres techniques pour contrôler la disponibilité de la fonctionnalité. Ce traitement réseau est distinct de la génération locale ; l’app n’inclut aucun contenu de réflexion dans les demandes de configuration. Les vérifications d’abonnement et la configuration distante peuvent nécessiter une connexion même si la génération est locale."
      ],
      [
        "Conservation des abonnements et demandes de confidentialité",
        "Supprimer le compte Luneta ou se déconnecter ne revient pas à résilier un abonnement App Store ni à demander l’effacement des achats chez Apple et RevenueCat. Ces données peuvent être conservées pour la gestion des abonnements, la restauration et les obligations légales. Pour demander l’accès ou l’effacement des données d’achat associées, contactez support@helloluneta.app ; nous pouvons vérifier votre identité et coordonner la demande avec le prestataire concerné. Ces prestataires peuvent traiter les données à l’international avec les garanties contractuelles et légales applicables."
      ]
    ],
    "choices": [
      [
        "Abonnements et données d’achat",
        "Gérez ou résiliez votre abonnement dans les réglages d’abonnements Apple. Utilisez Restaurer les achats dans Luneta pour récupérer les accès éligibles. Supprimer l’app ou le compte Luneta ne résilie pas l’abonnement. Pour demander l’accès ou l’effacement de l’historique RevenueCat ou de l’identifiant de compte associé, contactez support@helloluneta.app. Désactiver Firebase Analytics n’arrête pas le traitement des abonnements."
      ],
      [
        "Réflexion guidée en famille",
        "La réflexion est facultative. Fermer ou ignorer l’expérience efface son résultat temporaire ; annuler écarte la génération en cours. Les bilans d’origine restent jusqu’à leur suppression séparée. Dans Réglages, vous pouvez désactiver Analytics, y compris les événements d’utilisation et d’évaluation sans contenu familial. La génération locale n’envoie aucun contenu de réflexion à un service d’IA dans le cloud ; les vérifications Premium et la configuration sont des opérations réseau distinctes."
      ]
    ]
  },
  "de": {
    "date": "7. September 2026",
    "policy": [
      [
        "Käufe, Abonnements und RevenueCat",
        "Luneta nutzt Apple und RevenueCat, um App-Store-Käufe zu verarbeiten, Transaktionen zu prüfen, Käufe wiederherzustellen und den Zugang zu Premium-Funktionen zu bestimmen. RevenueCat verarbeitet Kaufhistorie und Abonnementstatus, darunter Produkte, Transaktionskennungen, Kauf- und Ablaufdaten, Verlängerungen und Abrechnungsprobleme, für App-Funktionen und Abonnementanalysen. Apple verarbeitet Zahlungsdaten; Luneta erhält über diese Integration keine Kartendaten.",
        "Die App sendet die Kennung des angemeldeten Kontos an RevenueCat, um Käufe und Zugriffsrechte diesem Konto zuzuordnen. Vor der Verknüpfung kann RevenueCat auch eine anonyme Nutzerkennung verwenden. Über Ihr Luneta-Konto können diese Informationen Ihrer Identität zugeordnet werden. Die Integration sendet nicht bewusst Namen, E-Mails, Kinderprofile, emotionale Notizen oder Aufnahmen als Kundenattribute. Diese Verarbeitung ist von optionalem Firebase Analytics getrennt und wird von Luneta nicht für Werbetracking verwendet."
      ],
      [
        "Begleitete Familienreflexion und KI",
        "Wenn verfügbar, verarbeitet die begleitete Familienreflexion eine begrenzte Auswahl aktueller Check-ins auf dem Gerät. Auf kompatiblen Geräten nutzt sie Apples Foundation Models lokal; bei Nichtverfügbarkeit oder fehlgeschlagener Validierung verwendet sie vorgefertigte lokalisierte Inhalte. Luneta sendet weder Reflexionseingaben noch erzeugte Texte an einen KI-Cloudanbieter und nutzt für diese Funktion kein Private Cloud Compute.",
        "Die Eingabe enthält nur Sprache und Region der App, eine grobe Altersgruppe und höchstens sieben Beobachtungen aus den letzten sieben Tagen: Emotionskategorie, optional vom Kind gewählter Unterstützungswunsch und relativer Zeitraum. Namen, Kontokennungen, genaue Geburtsdaten und Uhrzeiten, Freitextnotizen, Fotos und Sprachaufnahmen sind ausgeschlossen.",
        "Eingaben und Ergebnisse bleiben im Arbeitsspeicher, werden weder als Reflexionsverlauf gespeichert noch an Firestore gesendet und beim Schließen oder Zurücksetzen der Funktion verworfen. Ein Abbruch verwirft das ausstehende Ergebnis. Für die ursprünglichen Check-ins gelten weiterhin die üblichen Speicher- und Löschregeln."
      ],
      [
        "Optionale Reflexionsanalyse und Verfügbarkeit",
        "Mit Analytics-Einwilligung kann die App feste Kategorien zu Verfügbarkeit, Generierungsergebnis, Grund für Ersatzinhalte, grober Antwortzeit, Sprachgruppe und Aktionen wie hilfreich, nicht hilfreich, verwerfen oder erneut erzeugen senden. Diese Ereignisse enthalten keine Reflexionseingaben, erzeugten Texte oder Familienkennungen. Das Deaktivieren von Analytics stoppt diese Ereignisse.",
        "Firebase Remote Config ruft technische Einstellungen zur Verfügbarkeit der Funktion ab. Diese Netzwerkverarbeitung ist von der lokalen Generierung getrennt; die App fügt Konfigurationsanfragen keine Reflexionsinhalte hinzu. Abonnementprüfungen und Fernkonfiguration können eine Verbindung erfordern, obwohl die Generierung lokal erfolgt."
      ],
      [
        "Aufbewahrung von Kaufdaten und Datenschutzanfragen",
        "Das Löschen des Luneta-Kontos oder Abmelden kündigt kein App-Store-Abonnement und fordert keine Löschung der Kaufdaten bei Apple und RevenueCat an. Diese Daten können für Abonnementverwaltung, Wiederherstellung und gesetzliche Pflichten aufbewahrt werden. Für Auskunft oder Löschung zugehöriger Kaufdaten kontaktieren Sie support@helloluneta.app; wir können Ihre Identität prüfen und die Anfrage mit dem jeweiligen Anbieter abstimmen. Diese Anbieter können Daten unter den geltenden vertraglichen und gesetzlichen Schutzmaßnahmen international verarbeiten."
      ]
    ],
    "choices": [
      [
        "Abonnements und Kaufdaten",
        "Verwalten oder kündigen Sie Ihr Abonnement in Apples Abonnementeinstellungen. Nutzen Sie Käufe wiederherstellen in Luneta, um berechtigte Zugänge wiederherzustellen. Das Löschen der App oder des Luneta-Kontos kündigt kein Abonnement. Für Auskunft oder Löschung der RevenueCat-Kaufhistorie oder verknüpften Kontokennung kontaktieren Sie support@helloluneta.app. Das Deaktivieren von Firebase Analytics stoppt die Abonnementverarbeitung nicht."
      ],
      [
        "Begleitete Familienreflexion",
        "Die Nutzung ist freiwillig. Schließen oder Verwerfen löscht das vorübergehende Ergebnis; ein Abbruch verwirft die laufende Generierung. Ursprüngliche Check-ins bleiben bis zur gesonderten Löschung erhalten. In Einstellungen können Sie Analytics deaktivieren, einschließlich Nutzungs- und Bewertungsereignissen ohne Familieninhalte. Die lokale Generierung sendet keine Reflexionsinhalte an einen KI-Clouddienst; Premium-Prüfungen und Konfiguration sind getrennte Netzwerkvorgänge."
      ]
    ]
  },
  "it": {
    "date": "7 settembre 2026",
    "policy": [
      [
        "Acquisti, abbonamenti e RevenueCat",
        "Luneta utilizza Apple e RevenueCat per elaborare acquisti App Store, verificare transazioni, ripristinare acquisti e determinare l’accesso alle funzioni Premium. RevenueCat tratta cronologia degli acquisti e stato degli abbonamenti, inclusi prodotti, identificativi delle transazioni, date di acquisto e scadenza, rinnovi e problemi di fatturazione, per il funzionamento dell’app e l’analisi degli abbonamenti. Apple gestisce i dati di pagamento; Luneta non riceve dati delle carte tramite questa integrazione.",
        "L’app invia a RevenueCat l’identificativo dell’account connesso per associarvi acquisti e diritti di accesso. RevenueCat può anche utilizzare un identificativo anonimo prima dell’associazione. Queste informazioni possono essere collegate alla tua identità tramite l’account Luneta. L’integrazione non invia deliberatamente nomi, e-mail, profili dei bambini, note emotive o registrazioni come attributi cliente. Questo trattamento è separato da Firebase Analytics facoltativo e Luneta non lo usa per il tracciamento pubblicitario."
      ],
      [
        "Riflessione guidata in famiglia e IA",
        "Quando disponibile, la Riflessione guidata in famiglia elabora sul dispositivo una selezione limitata di check-in recenti. Sui dispositivi compatibili utilizza Foundation Models di Apple localmente; se non disponibile o se la generazione non supera la validazione, utilizza contenuti predefiniti e localizzati. Luneta non invia dati di input o testi generati a fornitori di IA nel cloud e non utilizza Private Cloud Compute per questa funzione.",
        "L’input contiene solo lingua e regione dell’app, una fascia d’età ampia e fino a sette osservazioni degli ultimi sette giorni: categoria emotiva, intenzione di sostegno scelta facoltativamente dal bambino e periodo relativo. Esclude nomi, identificativi dell’account, date di nascita e orari esatti, note libere, foto e registrazioni vocali.",
        "Input e risultati restano in memoria, non vengono salvati in una cronologia delle riflessioni né inviati a Firestore e vengono scartati alla chiusura o al ripristino dell’esperienza. Annullare la generazione scarta il risultato in corso. I check-in originali mantengono le normali regole di conservazione ed eliminazione."
      ],
      [
        "Analisi facoltativa della riflessione e disponibilità",
        "Con il consenso ad Analytics, l’app può inviare categorie fisse su disponibilità, esito della generazione, motivo del contenuto alternativo, intervallo di tempo di risposta, gruppo linguistico e azioni come utile, non utile, scartare o rigenerare. Questi eventi non contengono input della riflessione, testi generati o identificativi familiari. Disattivare Analytics interrompe questi eventi.",
        "Firebase Remote Config recupera impostazioni tecniche per controllare la disponibilità della funzione. Questo trattamento in rete è separato dalla generazione locale; l’app non include contenuti della riflessione nelle richieste di configurazione. Le verifiche degli abbonamenti e la configurazione remota possono richiedere una connessione anche se la generazione è locale."
      ],
      [
        "Conservazione degli acquisti e richieste sulla privacy",
        "Eliminare l’account Luneta o disconnettersi non equivale ad annullare un abbonamento App Store né a richiedere l’eliminazione dei dati di acquisto presso Apple e RevenueCat. Questi dati possono essere conservati per gestire abbonamenti, ripristinare acquisti e adempiere agli obblighi legali. Per richiedere accesso o eliminazione dei dati di acquisto associati, scrivi a support@helloluneta.app; possiamo verificare l’identità e coordinare la richiesta con il fornitore interessato. Questi fornitori possono trattare dati a livello internazionale con le tutele contrattuali e legali applicabili."
      ]
    ],
    "choices": [
      [
        "Abbonamenti e dati di acquisto",
        "Gestisci o annulla il tuo abbonamento nelle impostazioni degli abbonamenti Apple. Usa Ripristina acquisti in Luneta per recuperare gli accessi idonei. Eliminare l’app o l’account Luneta non annulla l’abbonamento. Per richiedere accesso o eliminazione della cronologia RevenueCat o dell’identificativo associato, scrivi a support@helloluneta.app. Disattivare Firebase Analytics non interrompe il trattamento degli abbonamenti."
      ],
      [
        "Riflessione guidata in famiglia",
        "L’uso della riflessione è facoltativo. Chiudere o scartare l’esperienza cancella il risultato temporaneo; annullare scarta la generazione in corso. I check-in originali restano fino alla loro eliminazione separata. In Impostazioni puoi disattivare Analytics, inclusi eventi di utilizzo e valutazione senza contenuti familiari. La generazione locale non invia contenuti della riflessione a servizi di IA nel cloud; verifiche Premium e configurazione sono operazioni di rete separate."
      ]
    ]
  },
  "es-mx": {
    "date": "7 de septiembre de 2026",
    "policy": [
      [
        "Compras, suscripciones y RevenueCat",
        "Luneta utiliza Apple y RevenueCat para procesar compras en App Store, validar transacciones, restaurar compras y determinar el acceso a las funciones Premium. RevenueCat trata el historial de compras y el estado de las suscripciones, incluidos productos, identificadores de transacción, fechas de compra y vencimiento, renovaciones y problemas de facturación, para el funcionamiento de la app y el análisis de suscripciones. Apple gestiona los datos de pago; Luneta no recibe datos de tarjetas mediante esta integración.",
        "La app envía el identificador de la cuenta con sesión iniciada a RevenueCat para vincular compras y derechos de acceso a esa cuenta. RevenueCat también puede utilizar un identificador anónimo antes de la vinculación. Estos datos pueden vincularse a tu identidad mediante tu cuenta Luneta. La integración no envía deliberadamente nombres, correos, perfiles infantiles, notas emocionales ni grabaciones como atributos de cliente. Este tratamiento es independiente de Firebase Analytics opcional y Luneta no lo utiliza para rastreo publicitario."
      ],
      [
        "Reflexión Guiada en Familia e IA",
        "Cuando está disponible, la Reflexión Guiada en Familia procesa en el dispositivo una selección limitada de registros recientes. En dispositivos compatibles utiliza Foundation Models de Apple de forma local; si no está disponible o la generación no supera la validación, utiliza contenido predefinido y localizado. Luneta no envía entradas de la reflexión ni textos generados a proveedores de IA en la nube ni utiliza Private Cloud Compute para esta función.",
        "La entrada contiene únicamente el idioma y región de la app, una franja de edad amplia y hasta siete observaciones de los últimos siete días: categoría emocional, intención de apoyo elegida opcionalmente por el menor y período relativo. Excluye nombres, identificadores de cuenta, fechas de nacimiento y horas exactas, notas libres, fotos y grabaciones de voz.",
        "Las entradas y los resultados generados permanecen en memoria, no se guardan como historial de reflexiones ni se envían a Firestore y se descartan al cerrar o reiniciar la experiencia. Cancelar la generación descarta el resultado pendiente. Los registros originales conservan sus reglas habituales de almacenamiento y eliminación."
      ],
      [
        "Analítica opcional de reflexión y disponibilidad",
        "Con consentimiento para Analytics, la app puede enviar categorías fijas sobre disponibilidad, resultado de generación, motivo del contenido alternativo, intervalo de tiempo de respuesta, grupo de idioma y acciones como útil, no útil, descartar o volver a generar. Estos eventos no contienen entradas de reflexión, textos generados ni identificadores familiares. Desactivar Analytics detiene estos eventos.",
        "Firebase Remote Config obtiene configuraciones técnicas para controlar la disponibilidad de la función. Este tratamiento en red es independiente de la generación local; la app no incluye contenido de reflexión en las solicitudes de configuración. Las comprobaciones de suscripciones y la configuración remota pueden requerir conexión aunque la generación sea local."
      ],
      [
        "Conservación de suscripciones y solicitudes de privacidad",
        "Eliminar la cuenta Luneta o cerrar sesión no equivale a cancelar una suscripción de App Store ni a solicitar la eliminación de registros de compra de Apple y RevenueCat. Estos registros pueden conservarse según sea necesario para administrar suscripciones, restaurar compras y cumplir obligaciones legales. Para solicitar acceso o eliminación de datos de compra asociados, escribe a support@helloluneta.app; podemos verificar tu identidad y coordinar la solicitud con el proveedor correspondiente. Estos proveedores pueden tratar datos internacionalmente con las protecciones contractuales y legales aplicables."
      ]
    ],
    "choices": [
      [
        "Suscripciones y datos de compra",
        "Administra o cancela tu suscripción en la configuración de suscripciones de Apple. Usa Restaurar compras en Luneta para recuperar accesos elegibles. Eliminar la app o la cuenta Luneta no cancela la suscripción. Para solicitar acceso o eliminación del historial de compras en RevenueCat o del identificador de cuenta vinculado, escribe a support@helloluneta.app. Desactivar Firebase Analytics no detiene el tratamiento de suscripciones."
      ],
      [
        "Reflexión Guiada en Familia",
        "Usar la reflexión es opcional. Cerrar o descartar la experiencia borra su resultado temporal; cancelar descarta la generación pendiente. Los registros originales permanecen hasta eliminarlos por separado. En Configuración puedes desactivar Analytics opcional, incluidos eventos de uso y valoración de la reflexión sin contenido familiar. La generación local no envía contenido de reflexión a un servicio de IA en la nube; las comprobaciones Premium y la configuración son operaciones de red independientes."
      ]
    ]
  }
};
