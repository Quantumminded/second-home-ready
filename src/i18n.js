import { createI18n } from 'vue-i18n';

// Centralized translations for all languages
const messages = {
  en: {
    common: {
      brand: 'Second Home Ready',
      tagline: 'Your second home, always ready to welcome you.',
      ctaPrimary: 'Request availability',
      ctaSecondary: 'Plan my arrival',
      close: 'Close',
      language: 'Language',
      learnMore: 'Learn more',
      required: 'This field is required.'
    },
    header: {
      logo: 'Second Home Ready',
      navHow: 'How it works',
      navIncluded: "What’s included",
      navWho: 'Who it’s for',
      navTrust: 'Why trust us',
      cta: 'Get your home ready'
    },
    hero: {
      title: 'Arrive to a home that feels lived in — not left behind.',
      subtitle:
        'We quietly prepare your second home before you arrive: clean, aired, checked, and truly ready, so you can start relaxing the moment you open the door.',
      primaryCta: 'Request preparation',
      secondaryCta: 'See how it works',
      badge: 'For owners of second homes & vacation houses'
    },
    howItWorks: {
      title: 'How it works',
      steps: [
        {
          title: 'Share your arrival details',
          text: 'Tell us when you arrive, where your property is, and any particular needs you may have.'
        },
        {
          title: 'We prepare your home in advance',
          text: 'Before you arrive, we clean, air the rooms, refresh linens, and carry out a basic property check.'
        },
        {
          title: 'You arrive, everything is ready',
          text: 'You unlock the door to a fresh, orderly home — with a short report and photos waiting in your inbox.'
        }
      ]
    },
    features: {
      title: 'What’s included before your arrival',
      items: [
        {
          title: 'Deep cleaning',
          text: 'Thorough cleaning of key living areas, bathrooms, and kitchen, adapted to your home and season.'
        },
        {
          title: 'Airing all rooms',
          text: 'Opening windows and airing out the property to remove stale air and humidity.'
        },
        {
          title: 'Fresh linens & towels',
          text: 'Beds prepared with fresh sheets and sets of towels laid out for guests as agreed.'
        },
        {
          title: 'Basic property check',
          text: 'Visual check for leaks, odours, mould, or obvious issues that should be addressed before arrival.'
        },
        {
          title: 'Photo report before arrival',
          text: 'Short written note and a few photos sent to you, so you know exactly what to expect.'
        }
      ]
    },
    target: {
      title: 'Is Second Home Ready for you?',
      paragraphs: [
        'Our service is designed for owners who cannot regularly visit their second home but want it to feel cared for.',
        'Ideal if you:',
        '- Own a holiday apartment or house you use a few times a year.',
        '- Live in another city or country and rely on flights or long drives.',
        '- Prefer a calm, reliable service rather than short-term rental management.',
        'We do not manage Airbnb or other guest bookings. Our focus is solely on preparing your home for you and your family.'
      ]
    },
    trust: {
      title: 'Trust, discretion, and continuity',
      blocks: [
        {
          title: 'Discreet and respectful',
          text: 'We treat your property as a private home, not as a holiday rental. No marketing photos, no unnecessary visitors.'
        },
        {
          title: 'Clear communication',
          text: 'You receive a simple overview after each visit: what was done, any observations, and photos where helpful.'
        },
        {
          title: 'Reliable routine',
          text: 'We aim to work with you over the long term, getting to know your preferences and your home’s specifics.'
        }
      ]
    },
    finalCta: {
      title: 'Tell us about your second home',
      text: 'Share your next arrival date and location. We will confirm availability and suggest a preparation plan for your property.',
      button: 'Send details via WhatsApp'
    },
    form: {
      title: 'Plan your next arrival',
      description:
        'Send us the essential details of your property and arrival. We will reply via WhatsApp with availability and next steps.',
      nameLabel: 'Full name',
      namePlaceholder: 'Your full name',
      emailLabel: 'Email (optional)',
      emailPlaceholder: 'you@example.com',
      locationLabel: 'Property location',
      locationPlaceholder: 'City / region (e.g. Lake Garda, Italy)',
      dateLabel: 'Arrival date',
      datePlaceholder: 'Select your arrival date',
      messageLabel: 'Message (optional)',
      messagePlaceholder: 'Special requests, arrival time, number of guests…',
      submit: 'Open WhatsApp message',
      cancel: 'Cancel',
      validation: {
        nameRequired: 'Please enter your name.',
        locationRequired: 'Please enter the property location.',
        dateRequired: 'Please select your arrival date.'
      },
      successNote:
        'A new WhatsApp chat will open with a prefilled message. You can review and send it when you are ready.'
    }
  },
  de: {
    common: {
      brand: 'Second Home Ready',
      tagline: 'Ihr zweites Zuhause – vorbereitet, bevor Sie ankommen.',
      ctaPrimary: 'Verfügbarkeit anfragen',
      ctaSecondary: 'Anreise planen',
      close: 'Schließen',
      language: 'Sprache',
      learnMore: 'Mehr erfahren',
      required: 'Dieses Feld ist erforderlich.'
    },
    header: {
      logo: 'Second Home Ready',
      navHow: 'Ablauf',
      navIncluded: 'Leistungen',
      navWho: 'Für wen',
      navTrust: 'Vertrauen',
      cta: 'Zuhause vorbereiten lassen'
    },
    hero: {
      title: 'Ankommen in einem Zuhause, das bewohnt wirkt – nicht verlassen.',
      subtitle:
        'Wir bereiten Ihr Zweit- oder Ferienhaus vor Ihrer Anreise vor: gereinigt, gelüftet, geprüft und wirklich bereit, damit Sie vom ersten Moment an entspannen können.',
      primaryCta: 'Vorbereitung anfragen',
      secondaryCta: 'Ablauf ansehen',
      badge: 'Für Besitzer von Zweit- und Ferienwohnungen'
    },
    howItWorks: {
      title: 'So funktioniert Second Home Ready',
      steps: [
        {
          title: 'Sie teilen Ihre Anreisedaten',
          text: 'Sie nennen uns Zeitpunkt, Ort Ihrer Immobilie und besondere Wünsche.'
        },
        {
          title: 'Wir bereiten Ihr Zuhause vor',
          text: 'Vor Ihrer Ankunft reinigen wir, lüften alle Räume, bereiten Wäsche vor und machen einen Basis-Check.'
        },
        {
          title: 'Sie kommen an – alles ist bereit',
          text: 'Sie öffnen die Tür zu einem frischen, aufgeräumten Zuhause – mit kurzem Bericht und Fotos vorab.'
        }
      ]
    },
    features: {
      title: 'Leistungen vor Ihrer Anreise',
      items: [
        {
          title: 'Gründliche Reinigung',
          text: 'Sorgfältige Reinigung der wichtigsten Wohnbereiche, Bäder und Küche – abgestimmt auf Haus und Saison.'
        },
        {
          title: 'Lüften aller Räume',
          text: 'Öffnen und Durchlüften der Räume, um abgestandene Luft und Feuchtigkeit zu reduzieren.'
        },
        {
          title: 'Frische Bettwäsche & Handtücher',
          text: 'Betten mit frischer Wäsche, Handtuchsets nach Vereinbarung für Sie vorbereitet.'
        },
        {
          title: 'Basis-Check der Immobilie',
          text: 'Sichtprüfung auf Feuchtigkeit, Gerüche, Schimmel oder offensichtliche Probleme vor Ihrer Anreise.'
        },
        {
          title: 'Fotobericht vor Ankunft',
          text: 'Kurze Zusammenfassung mit einigen Fotos, damit Sie genau wissen, wie Ihr Zuhause Sie erwartet.'
        }
      ]
    },
    target: {
      title: 'Für wen ist Second Home Ready gedacht?',
      paragraphs: [
        'Unser Service richtet sich an Eigentümer, die ihr zweites Zuhause nicht regelmäßig nutzen können, es aber gut betreut wissen möchten.',
        'Besonders passend, wenn Sie:',
        '- Eine Ferienwohnung oder ein Haus besitzen, das Sie nur wenige Male im Jahr nutzen.',
        '- In einer anderen Stadt oder im Ausland leben und auf Flüge oder lange Fahrten angewiesen sind.',
        '- Einen ruhigen, verlässlichen Service wünschen – ohne Kurzzeitvermietung oder Gästemanagement.',
        'Wir verwalten keine Airbnb- oder Feriengäste. Unser Fokus liegt ausschließlich darauf, Ihr Zuhause für Sie und Ihre Familie vorzubereiten.'
      ]
    },
    trust: {
      title: 'Vertrauen, Diskretion und Verlässlichkeit',
      blocks: [
        {
          title: 'Diskret und respektvoll',
          text: 'Wir behandeln Ihre Immobilie als privates Zuhause, nicht als Ferienanlage. Keine Werbefotos, kein unnötiger Zugang.'
        },
        {
          title: 'Klare Rückmeldungen',
          text: 'Nach jedem Besuch erhalten Sie eine übersichtliche Rückmeldung: Was wurde gemacht, welche Beobachtungen gab es, mit Fotos wo sinnvoll.'
        },
        {
          title: 'Langfristige Zusammenarbeit',
          text: 'Unser Ziel ist eine kontinuierliche Betreuung, bei der wir Ihr Haus und Ihre Vorlieben immer besser kennenlernen.'
        }
      ]
    },
    finalCta: {
      title: 'Erzählen Sie uns von Ihrem Zweitwohnsitz',
      text: 'Teilen Sie Ort und Datum Ihrer nächsten Anreise. Wir prüfen Verfügbarkeit und schlagen einen passenden Vorbereitungsplan vor.',
      button: 'Details per WhatsApp senden'
    },
    form: {
      title: 'Anreise planen',
      description:
        'Senden Sie uns die wichtigsten Eckdaten zu Immobilie und Anreise. Wir melden uns per WhatsApp mit Verfügbarkeit und den nächsten Schritten.',
      nameLabel: 'Vollständiger Name',
      namePlaceholder: 'Ihr vollständiger Name',
      emailLabel: 'E-Mail (optional)',
      emailPlaceholder: 'sie@beispiel.de',
      locationLabel: 'Lage der Immobilie',
      locationPlaceholder: 'Stadt / Region (z. B. Gardasee, Italien)',
      dateLabel: 'Anreisedatum',
      datePlaceholder: 'Anreisedatum wählen',
      messageLabel: 'Nachricht (optional)',
      messagePlaceholder: 'Besondere Wünsche, Ankunftszeit, Personenzahl…',
      submit: 'WhatsApp-Nachricht öffnen',
      cancel: 'Abbrechen',
      validation: {
        nameRequired: 'Bitte geben Sie Ihren Namen ein.',
        locationRequired: 'Bitte geben Sie die Lage der Immobilie an.',
        dateRequired: 'Bitte wählen Sie ein Anreisedatum.'
      },
      successNote:
        'Es öffnet sich ein neuer WhatsApp-Chat mit einer vor ausgefüllten Nachricht. Sie können diese prüfen und senden, wenn Sie möchten.'
    }
  },
  it: {
    common: {
      brand: 'Second Home Ready',
      tagline: 'La tua seconda casa, pronta prima del tuo arrivo.',
      ctaPrimary: 'Richiedi disponibilità',
      ctaSecondary: 'Organizza l’arrivo',
      close: 'Chiudi',
      language: 'Lingua',
      learnMore: 'Scopri di più',
      required: 'Questo campo è obbligatorio.'
    },
    header: {
      logo: 'Second Home Ready',
      navHow: 'Come funziona',
      navIncluded: 'Cosa è incluso',
      navWho: 'Per chi',
      navTrust: 'Affidabilità',
      cta: 'Prepara la mia casa'
    },
    hero: {
      title: 'Arrivare in una casa che ti aspetta, non in una casa lasciata vuota.',
      subtitle:
        'Prepariamo la tua seconda casa prima del tuo arrivo: pulita, arieggiata, controllata e davvero pronta, così puoi rilassarti da subito.',
      primaryCta: 'Richiedi la preparazione',
      secondaryCta: 'Guarda come funziona',
      badge: 'Per proprietari di seconde case e case vacanza'
    },
    howItWorks: {
      title: 'Come funziona Second Home Ready',
      steps: [
        {
          title: 'Ci comunichi il tuo arrivo',
          text: 'Indichi quando arrivi, dove si trova la casa e se hai esigenze particolari.'
        },
        {
          title: 'Prepariamo la casa in anticipo',
          text: 'Prima del tuo arrivo puliamo, arieggiamo gli ambienti, prepariamo la biancheria e facciamo un controllo di base.'
        },
        {
          title: 'Arrivi e trovi tutto pronto',
          text: 'Apri la porta e trovi una casa fresca e in ordine, con un breve resoconto e qualche foto inviati in anticipo.'
        }
      ]
    },
    features: {
      title: 'Cosa facciamo prima del tuo arrivo',
      items: [
        {
          title: 'Pulizia approfondita',
          text: 'Pulizia accurata delle principali zone giorno, bagni e cucina, adattata alla casa e alla stagione.'
        },
        {
          title: 'Arieggiatura degli ambienti',
          text: 'Finestre aperte e casa arieggiata per togliere aria viziata e umidità.'
        },
        {
          title: 'Biancheria e asciugamani freschi',
          text: 'Letti preparati con lenzuola pulite e set di asciugamani pronti secondo le tue indicazioni.'
        },
        {
          title: 'Controllo di base',
          text: 'Verifica visiva di eventuali infiltrazioni, odori, muffe o problemi evidenti prima del tuo arrivo.'
        },
        {
          title: 'Report fotografico',
          text: 'Breve descrizione con alcune foto, così sai che cosa ti aspetta quando arrivi.'
        }
      ]
    },
    target: {
      title: 'Per chi è pensato Second Home Ready?',
      paragraphs: [
        'Il servizio è pensato per chi non può visitare spesso la propria seconda casa, ma vuole che sia sempre curata.',
        'È ideale se:',
        '- Possiedi un appartamento o una casa per le vacanze che usi solo alcune volte all’anno.',
        '- Vivi in un’altra città o all’estero e devi organizzare viaggi o voli.',
        '- Preferisci un servizio tranquillo e affidabile, non la gestione di affitti turistici.',
        'Non gestiamo Airbnb o altre prenotazioni di ospiti. Ci occupiamo solo di preparare la casa per te e per la tua famiglia.'
      ]
    },
    trust: {
      title: 'Affidabilità, discrezione, continuità',
      blocks: [
        {
          title: 'Approccio discreto',
          text: 'Trattiamo la tua casa come una residenza privata, non come una struttura turistica. Niente foto promozionali, nessun accesso non necessario.'
        },
        {
          title: 'Comunicazione chiara',
          text: 'Dopo ogni visita ricevi un resoconto semplice: cosa è stato fatto, eventuali osservazioni e foto quando utili.'
        },
        {
          title: 'Relazione nel tempo',
          text: 'Lavoriamo con l’idea di un rapporto continuativo, conoscendo sempre meglio la casa e le tue preferenze.'
        }
      ]
    },
    finalCta: {
      title: 'Raccontaci la tua seconda casa',
      text: 'Indicaci la località e la data del prossimo arrivo. Ti risponderemo su WhatsApp con la disponibilità e una proposta di preparazione.',
      button: 'Invia dettagli via WhatsApp'
    },
    form: {
      title: 'Organizza il prossimo arrivo',
      description:
        'Inviaci le informazioni essenziali sulla casa e sull’arrivo. Ti risponderemo su WhatsApp con disponibilità e passaggi successivi.',
      nameLabel: 'Nome e cognome',
      namePlaceholder: 'Il tuo nome completo',
      emailLabel: 'Email (facoltativa)',
      emailPlaceholder: 'tu@example.com',
      locationLabel: 'Località della proprietà',
      locationPlaceholder: 'Città / zona (es. Lago di Garda, Italia)',
      dateLabel: 'Data di arrivo',
      datePlaceholder: 'Seleziona la data di arrivo',
      messageLabel: 'Messaggio (facoltativo)',
      messagePlaceholder: 'Richieste particolari, orario di arrivo, numero di persone…',
      submit: 'Apri messaggio WhatsApp',
      cancel: 'Annulla',
      validation: {
        nameRequired: 'Inserisci il tuo nome.',
        locationRequired: 'Inserisci la località della proprietà.',
        dateRequired: 'Seleziona una data di arrivo.'
      },
      successNote:
        'Si aprirà una nuova chat WhatsApp con un messaggio già compilato. Potrai rivederlo e inviarlo quando preferisci.'
    }
  }
};

export const i18n = createI18n({
  legacy: false,
  locale: 'en',
  fallbackLocale: 'en',
  messages
});

