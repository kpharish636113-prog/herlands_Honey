export type JournalEntry = {
  slug: string;
  title: string;
  titleTa: string;
  label: string;
  labelTa: string;
  publishedAt: string;
  image: string;
  paragraphs: { en: string; ta: string }[];
};

export const journalEntries: JournalEntry[] = [
  {
    slug: "how-to-store-honey",
    title: "How to Store Honey Properly to Ensure Freshness",
    titleTa: "தேனைப் புத்துணர்வுடன் சரியாகச் சேமிப்பது எப்படி",
    label: "Honey care",
    labelTa: "தேன் பராமரிப்பு",
    publishedAt: "16 May 2025",
    image: "/media/herland-journal/honey-storage.png",
    paragraphs: [
      {
        en: "Keep honey in a tightly closed, food-safe container in a cool, dry cupboard away from direct sunlight, heat and moisture. A clean, dry spoon helps keep water and food particles out of the jar.",
        ta: "தேனை நன்றாக மூடிய, உணவுக்குப் பாதுகாப்பான பாத்திரத்தில் வைத்து, நேரடி வெயில், வெப்பம் மற்றும் ஈரப்பதம் இல்லாத குளிர்ச்சியான உலர்ந்த இடத்தில் சேமிக்கவும். சுத்தமான உலர்ந்த கரண்டியைப் பயன்படுத்துவது தேனில் ஈரப்பதம் மற்றும் உணவுத் துகள்கள் சேர்வதைத் தடுக்க உதவும்.",
      },
      {
        en: "Honey may crystallize naturally over time. Crystallization alone does not mean it has spoiled. If you prefer it runny, place the closed jar in warm water and let it soften gradually; avoid overheating it.",
        ta: "காலப்போக்கில் தேன் இயல்பாகப் படிகமாகலாம். படிகமாதல் மட்டும் தேன் கெட்டுவிட்டது என்று அர்த்தமல்ல. திரவமாக விரும்பினால், மூடிய பாத்திரத்தை வெதுவெதுப்பான நீரில் வைத்து மெதுவாக இளக்கவும்; அதிக வெப்பம் கொடுக்க வேண்டாம்.",
      },
    ],
  },
  {
    slug: "honey-and-energy",
    title: "Honey and Energy: What to Know",
    titleTa: "தேனும் ஆற்றலும்: தெரிந்துகொள்ள வேண்டியவை",
    label: "Honey and food",
    labelTa: "தேன் மற்றும் உணவு",
    publishedAt: "5 May 2025",
    image: "/media/herland-journal/honey-energy.png",
    paragraphs: [
      {
        en: "Honey contains naturally occurring sugars, mainly glucose and fructose, so it provides energy. Its flavour makes it useful as a sweetener in drinks, snacks and recipes, but it is still a concentrated source of sugar.",
        ta: "தேனில் முக்கியமாக குளுக்கோஸ் மற்றும் ஃப்ரக்டோஸ் போன்ற இயற்கைச் சர்க்கரைகள் உள்ளன; எனவே அது ஆற்றலை வழங்குகிறது. பானங்கள், சிற்றுண்டிகள் மற்றும் சமையலில் இனிப்பூட்டியாகப் பயன்படுத்தலாம்; இருப்பினும் இது செறிவான சர்க்கரை மூலமாகும்.",
      },
      {
        en: "Honey is not a guaranteed treatment for tiredness, a substitute for balanced meals, or a special sports supplement. Enjoy it in moderation. People managing blood glucose should include honey in their overall sugar intake and follow their clinician's advice.",
        ta: "சோர்வுக்கான உறுதியான சிகிச்சையாகவோ, சமநிலையான உணவுக்கு மாற்றாகவோ, சிறப்பு விளையாட்டு ஊட்டச்சத்தாகவோ தேனை கருத வேண்டாம். அளவோடு பயன்படுத்துங்கள். இரத்தச் சர்க்கரையை கண்காணிப்பவர்கள், தங்கள் மொத்த சர்க்கரை அளவில் தேனையும் கணக்கிட்டு மருத்துவரின் ஆலோசனையைப் பின்பற்ற வேண்டும்.",
      },
    ],
  },
  {
    slug: "local-honey-and-its-origin",
    title: "Why Local Honey Is a Game-Changer: Know Its Origin",
    titleTa: "உள்ளூர் தேனின் மூலத்தை அறிந்துகொள்வது",
    label: "Honey and origin",
    labelTa: "தேன் மற்றும் அதன் மூலம்",
    publishedAt: "30 Apr 2025",
    image: "/media/herland-journal/local-honey.png",
    paragraphs: [
      {
        en: "Local honey reflects the flowers, seasons and landscapes where bees forage. Asking where and how a honey was produced can help you understand its floral character and the beekeeping practices behind it.",
        ta: "உள்ளூர் தேன், தேனீக்கள் உணவு தேடும் இடங்களின் மலர்கள், பருவங்கள் மற்றும் நிலப்பரப்பை பிரதிபலிக்கிறது. தேன் எங்கு, எவ்வாறு தயாரிக்கப்பட்டது என்று கேட்பது அதன் மலர்ச் சுவையையும் தேனீ வளர்ப்பு முறையையும் புரிந்துகொள்ள உதவும்.",
      },
      {
        en: "Local honey has not been proven to prevent or treat seasonal allergies, and pollen in honey is not a substitute for allergy care. Honey is also a sugar and should not be given to children under 12 months. Ask a qualified health professional about medical concerns.",
        ta: "உள்ளூர் தேன் பருவகால ஒவ்வாமையைத் தடுக்கவோ குணப்படுத்தவோ நிரூபிக்கப்படவில்லை; தேனில் உள்ள மகரந்தம் ஒவ்வாமை சிகிச்சைக்கு மாற்றாகாது. தேனில் சர்க்கரை இருப்பதால் 12 மாதங்களுக்குக் குறைவான குழந்தைகளுக்கு கொடுக்கக்கூடாது. உடல்நலக் கவலைகளுக்கு தகுதியான மருத்துவ நிபுணரை அணுகவும்.",
      },
    ],
  },
  {
    slug: "honey-vs-sugar",
    title: "The Truth About Honey vs. Sugar: Comparing Sweeteners",
    titleTa: "தேன் மற்றும் சர்க்கரை: இனிப்பூட்டிகளின் ஒப்பீடு",
    label: "Honey and food",
    labelTa: "தேன் மற்றும் உணவு",
    publishedAt: "29 Apr 2025",
    image: "/media/herland-journal/honey-vs-sugar.png",
    paragraphs: [
      {
        en: "Honey and table sugar are both sweeteners and both contribute sugars to the diet. Honey contains a mixture of sugars and small amounts of other naturally occurring compounds; its exact composition and flavour vary with floral source.",
        ta: "தேன் மற்றும் மேசைச் சர்க்கரை இரண்டும் இனிப்பூட்டிகள்; இரண்டும் உணவில் சர்க்கரையைச் சேர்க்கின்றன. தேனில் பலவகைச் சர்க்கரைகளுடன் சிறிய அளவில் பிற இயற்கைக் கூறுகளும் உள்ளன; மலர்மூலத்தைப் பொறுத்து அதன் கலவையும் சுவையும் மாறும்.",
      },
      {
        en: "Honey is not sugar-free and is not automatically a healthier choice for everyone. Use either sweetener in moderation. People with diabetes or other dietary needs should follow advice from their healthcare professional. Never give honey to a child under 12 months.",
        ta: "தேனில் சர்க்கரை உள்ளது; அனைவருக்கும் அது தானாகவே ஆரோக்கியமான தேர்வாகாது. எந்த இனிப்பூட்டியையும் அளவோடு பயன்படுத்துங்கள். நீரிழிவு அல்லது சிறப்பு உணவுத் தேவைகள் உள்ளவர்கள் மருத்துவ நிபுணரின் ஆலோசனையைப் பின்பற்ற வேண்டும். 12 மாதங்களுக்குக் குறைவான குழந்தைகளுக்கு தேன் கொடுக்க வேண்டாம்.",
      },
    ],
  },
  {
    slug: "raw-honey-what-it-means",
    title: "Raw Honey: What It Means and What to Know",
    titleTa: "பதப்படுத்தாத தேன் என்றால் என்ன?",
    label: "Honey basics",
    labelTa: "தேன் அடிப்படைகள்",
    publishedAt: "28 Apr 2025",
    image: "/media/herland-journal/raw-honey.png",
    paragraphs: [
      {
        en: "The term raw is commonly used for honey that has received little processing after harvest. Filtering and heating practices vary by producer, so ask how a particular batch was handled rather than relying on appearance alone.",
        ta: "பதப்படுத்தாத தேன் என்ற சொல், அறுவடைக்குப் பிறகு குறைந்த அளவு செயலாக்கம் செய்யப்பட்ட தேனைக் குறிக்கப் பொதுவாகப் பயன்படுகிறது. வடிகட்டுதல் மற்றும் சூடாக்கும் முறைகள் தயாரிப்பாளருக்கு ஏற்ப மாறும்; தோற்றத்தை மட்டும் நம்பாமல் குறிப்பிட்ட தொகுதி எவ்வாறு கையாளப்பட்டது என்று கேளுங்கள்.",
      },
      {
        en: "Natural honey can vary in colour, aroma and texture, and may crystallize. These characteristics alone do not prove purity or a health benefit. Honey is not a medicine and must not be given to children under 12 months.",
        ta: "இயற்கைத் தேனின் நிறம், மணம் மற்றும் பதம் மாறுபடலாம்; அது படிகமாகவும் மாறலாம். இக்குணங்கள் மட்டும் தூய்மையையோ உடல்நல நன்மையையோ நிரூபிக்காது. தேன் மருந்தல்ல; 12 மாதங்களுக்குக் குறைவான குழந்தைகளுக்கு கொடுக்கக்கூடாது.",
      },
    ],
  },
  {
    slug: "honey-recipes",
    title: "Top 5 Honey Recipes to Try at Home",
    titleTa: "வீட்டில் செய்து பார்க்க ஐந்து தேன் உணவுக் குறிப்புகள்",
    label: "Recipes",
    labelTa: "சமையல் குறிப்புகள்",
    publishedAt: "27 Apr 2025",
    image: "/media/herland-journal/honey-recipes.png",
    paragraphs: [
      {
        en: "Try honey in lemon water, oats chilla, dry-fruit ladoo, yoghurt with fruit, or a simple dressing. Add it to warm—not boiling—drinks, or mix a little into a recipe to bring out its floral sweetness.",
        ta: "எலுமிச்சை நீர், ஓட்ஸ் சில்லா, உலர் பழ லட்டு, பழத்துடன் தயிர் அல்லது எளிய சாலட் சாஸ் ஆகியவற்றில் தேனைப் பயன்படுத்திப் பாருங்கள். கொதிக்கும் பானத்திற்கு பதிலாக வெதுவெதுப்பான பானத்தில் சேர்க்கவும் அல்லது மலர்ச்சுவை தர சிறிதளவு சமையல் குறிப்பில் கலக்கவும்.",
      },
      {
        en: "Adjust the amount to taste: honey is sweet and concentrated. Keep prepared foods chilled when needed, and remember that honey should not be served to children under 12 months.",
        ta: "சுவைக்கேற்ப அளவை மாற்றுங்கள்: தேன் செறிவான இனிப்பைக் கொண்டது. தேவையான உணவுகளை குளிர்சாதனத்தில் வையுங்கள்; 12 மாதங்களுக்குக் குறைவான குழந்தைகளுக்கு தேன் வழங்கக்கூடாது என்பதையும் நினைவில் கொள்ளுங்கள்.",
      },
    ],
  },
  {
    slug: "honey-and-skincare",
    title: "Honey and Skincare: Sensible Things to Know",
    titleTa: "தேன் மற்றும் தோல் பராமரிப்பு: கவனிக்க வேண்டியவை",
    label: "Honey and care",
    labelTa: "தேன் மற்றும் பராமரிப்பு",
    publishedAt: "26 Apr 2025",
    image: "/media/herland-journal/honey-skincare.png",
    paragraphs: [
      {
        en: "Honey is sometimes used in homemade skincare, but claims that it clears acne, fades scars or treats skin conditions should not be taken as established medical advice. Skin sensitivity varies, and natural ingredients can still cause irritation or allergic reactions.",
        ta: "வீட்டில் தயாரிக்கும் தோல் பராமரிப்பில் சிலர் தேனைப் பயன்படுத்துகின்றனர்; ஆனால் முகப்பரு, தழும்புகள் அல்லது தோல் நோய்களை குணப்படுத்தும் என்ற கூற்றுகளை உறுதியான மருத்துவ ஆலோசனையாகக் கருத வேண்டாம். தோல் உணர்திறன் மாறுபடும்; இயற்கைப் பொருட்களும் எரிச்சல் அல்லது ஒவ்வாமையை ஏற்படுத்தலாம்.",
      },
      {
        en: "If you choose to try a topical product, test a small area first and stop if irritation occurs. Do not apply food honey to a wound or use it instead of medical treatment; seek advice from a qualified professional for skin concerns.",
        ta: "தோலில் பயன்படுத்தத் தேர்ந்தெடுத்தால், முதலில் சிறிய பகுதியில் சோதித்து எரிச்சல் ஏற்பட்டால் நிறுத்துங்கள். காயத்தில் உணவுத் தேனைப் பயன்படுத்தவோ மருத்துவ சிகிச்சைக்கு மாற்றாகக் கருதவோ வேண்டாம்; தோல் பிரச்சினைகளுக்கு தகுதியான நிபுணரின் ஆலோசனையைப் பெறுங்கள்.",
      },
    ],
  },
  {
    slug: "choosing-honey",
    title: "How to Choose Honey: A Practical Buying Guide",
    titleTa: "தேனைத் தேர்ந்தெடுப்பது: நடைமுறை வாங்கும் வழிகாட்டி",
    label: "Buying guide",
    labelTa: "வாங்கும் வழிகாட்டி",
    publishedAt: "16 Apr 2025",
    image: "/media/herland-journal/organic-honey-guide.png",
    paragraphs: [
      {
        en: "When choosing honey, check its producer, floral or geographic origin, pack size, ingredients and batch information. Ask how it was harvested and processed, and look for clear contact details and any available test reports.",
        ta: "தேனைத் தேர்ந்தெடுக்கும்போது தயாரிப்பாளர், மலர் அல்லது புவியியல் மூலம், பொதி அளவு, உட்பொருட்கள் மற்றும் தொகுதி விவரங்களைச் சரிபார்க்கவும். அது எவ்வாறு அறுவடை செய்து செயலாக்கப்பட்டது என்று கேளுங்கள்; தெளிவான தொடர்பு விவரங்களையும் கிடைக்கும் பரிசோதனை அறிக்கைகளையும் பாருங்கள்.",
      },
      {
        en: "Organic certification requirements differ by region. Do not assume a honey is certified organic unless the producer can show applicable certification. Colour, thickness and crystallization are not reliable stand-alone tests of authenticity.",
        ta: "இயற்கைச் சான்றிதழ் விதிகள் பகுதிக்கு ஏற்ப மாறுபடும். பொருந்தும் சான்றிதழை தயாரிப்பாளர் காட்டாவிட்டால் தேன் சான்றளிக்கப்பட்ட இயற்கைத் தேன் என்று கருத வேண்டாம். நிறம், கெட்டித்தன்மை மற்றும் படிகமாதல் ஆகியவை மட்டும் உண்மைத்தன்மையை நிரூபிக்காது.",
      },
    ],
  },
  {
    slug: "honey-adulteration-testing",
    title: "Detecting Honey Adulteration: A Scientific Approach",
    titleTa: "தேன் கலப்படத்தைக் கண்டறிதல்: அறிவியல் அணுகுமுறை",
    label: "Research and quality",
    labelTa: "ஆராய்ச்சி மற்றும் தரம்",
    publishedAt: "9 Apr 2025",
    image: "/media/herland-journal/honey-testing.png",
    paragraphs: [
      {
        en: "Honey authenticity is assessed using suitable laboratory methods and documented batch information. Advanced analysis may include techniques such as chromatography or NMR; screening methods have limits and should not be treated as conclusive proof on their own.",
        ta: "தேன் உண்மைத்தன்மை பொருத்தமான ஆய்வக முறைகள் மற்றும் தொகுதி ஆவணங்கள் மூலம் மதிப்பிடப்படுகிறது. மேம்பட்ட ஆய்வில் குரோமாட்டோகிராபி அல்லது NMR போன்ற முறைகள் இருக்கலாம்; ஆரம்பத் திரையிடல் முறைகளுக்கு வரம்புகள் உள்ளன, அவற்றை மட்டும் இறுதியான ஆதாரமாகக் கருதக்கூடாது.",
      },
      {
        en: "Simple home tests based on water, flame or texture cannot reliably establish whether honey is pure. Herland's says batch test information is provided through the QR code on its jars; check the report for the specific product and batch.",
        ta: "நீர், தீ அல்லது பதத்தை அடிப்படையாகக் கொண்ட எளிய வீட்டு சோதனைகள் தேன் தூய்மையானதா என்பதை நம்பகமாக நிரூபிக்காது. Herland's தேன் பாட்டில்களின் QR குறியீட்டில் தொகுதி பரிசோதனைத் தகவல் வழங்கப்படுவதாகக் கூறுகிறது; குறிப்பிட்ட பொருள் மற்றும் தொகுதிக்கான அறிக்கையைச் சரிபார்க்கவும்.",
      },
    ],
  },
  {
    slug: "beekeeping-process",
    title: "Beekeeping: A Step-by-Step Introduction",
    titleTa: "தேனீ வளர்ப்பு: படிப்படியான அறிமுகம்",
    label: "Beekeeping",
    labelTa: "தேனீ வளர்ப்பு",
    publishedAt: "8 Apr 2025",
    image: "/media/herland-journal/beekeeping-process.png",
    paragraphs: [
      {
        en: "Responsible beekeeping begins with learning the local bee species, their colony needs and seasonal forage. Choose a safe, sheltered hive location with access to flowering plants and water, and use suitable protective gear and tools.",
        ta: "பொறுப்பான தேனீ வளர்ப்பு உள்ளூர் தேனீ இனங்கள், அவற்றின் கூட்டத் தேவைகள் மற்றும் பருவகால உணவுத் தாவரங்களைப் புரிந்துகொள்வதிலிருந்து தொடங்குகிறது. மலரும் தாவரங்களும் நீரும் கிடைக்கும் பாதுகாப்பான, காற்றிலிருந்து காக்கப்பட்ட இடத்தைத் தேர்ந்தெடுத்து உரிய பாதுகாப்பு உடை மற்றும் கருவிகளைப் பயன்படுத்துங்கள்.",
      },
      {
        en: "Regular, careful inspections help beekeepers monitor colony health, food stores, space and pests. Harvest only when the colony can spare its stores, follow local regulations, and get hands-on training from an experienced beekeeper before starting.",
        ta: "தொடர்ச்சியான கவனமான ஆய்வுகள் கூட்டத்தின் ஆரோக்கியம், உணவுச் சேமிப்பு, இடவசதி மற்றும் பூச்சிகளை கண்காணிக்க உதவும். கூட்டத்திற்கு தேவையான தேனை விட்டுவிட்டு மீதமுள்ளதை மட்டுமே அறுவடை செய்யுங்கள்; உள்ளூர் விதிகளைப் பின்பற்றி அனுபவமுள்ள தேனீ வளர்ப்பாளரிடம் பயிற்சி பெறுங்கள்.",
      },
    ],
  },
  {
    slug: "manuka-honey",
    title: "Manuka Honey: Origin, MGO and UMF Explained",
    titleTa: "மனுக்கா தேன்: மூலம், MGO மற்றும் UMF விளக்கம்",
    label: "Honey varieties",
    labelTa: "தேன் வகைகள்",
    publishedAt: "6 Apr 2025",
    image: "/media/herland-journal/manuka-honey.jpg",
    paragraphs: [
      {
        en: "Manuka honey comes from nectar gathered from the Manuka tree (Leptospermum scoparium), native to New Zealand and parts of Australia. Its flowering season is short, and its flavour and composition reflect the region and harvest.",
        ta: "மனுக்கா மரத்தின் (Leptospermum scoparium) மலர்களிலிருந்து சேகரிக்கப்படும் தேன் மனுக்கா தேன் எனப்படுகிறது. இந்த மரம் நியூசிலாந்திலும் ஆஸ்திரேலியாவின் சில பகுதிகளிலும் காணப்படுகிறது. அதன் குறுகிய பூக்கும் காலம், சுவை மற்றும் கலவை ஆகியவை பிராந்தியத்தையும் அறுவடையையும் பிரதிபலிக்கின்றன.",
      },
      {
        en: "MGO describes methylglyoxal content, while UMF is a certification and grading system used for qualifying Manuka honey. Check the producer, traceability and certification details on a label. A grade is a product-quality measure, not a promise that honey will treat an illness.",
        ta: "MGO என்பது மெத்தில் கிளையோக்சல் அளவைக் குறிக்கிறது; தகுதி பெற்ற மனுக்கா தேனுக்கு UMF சான்றிதழ் மற்றும் தரமதிப்பீட்டு முறை பயன்படுத்தப்படுகிறது. லேபிளில் தயாரிப்பாளர், தடமறிதல் மற்றும் சான்றிதழ் விவரங்களைச் சரிபார்க்கவும். தரமதிப்பீடு என்பது தயாரிப்புத் தரத்தைச் சுட்டும்; நோயைக் குணப்படுத்தும் உறுதியல்ல.",
      },
    ],
  },
  {
    slug: "honey-bee-biomimicry",
    title: "How Honey Bees Inspire Human Innovation",
    titleTa: "தேனீக்கள் மனிதப் புதுமைக்கு எவ்வாறு ஊக்கமளிக்கின்றன",
    label: "Bee science",
    labelTa: "தேனீ அறிவியல்",
    publishedAt: "4 Apr 2025",
    image: "/media/herland-journal/bee-biomimicry.png",
    paragraphs: [
      {
        en: "Biomimicry looks to nature for design ideas. A honeycomb's hexagonal cells combine efficient use of space with a strong, lightweight structure, inspiring designs in packaging, construction and engineering.",
        ta: "இயற்கையிலிருந்து வடிவமைப்பு யோசனைகளைப் பெறுவது பயோமிமிக்ரி எனப்படுகிறது. தேன்கூட்டின் அறுகோண அறைகள் குறைந்த இடத்தில் வலிமையான, எடைகுறைந்த அமைப்பை உருவாக்குகின்றன; இது பொதியிடல், கட்டுமானம் மற்றும் பொறியியலில் வடிவமைப்புகளுக்கு ஊக்கமளிக்கிறது.",
      },
      {
        en: "Bee colonies also offer examples of coordinated behaviour: foragers share information about food sources through movement and signals, including the waggle dance. Researchers study such systems for ideas in robotics, logistics and distributed decision-making.",
        ta: "தேனீக் கூட்டங்களின் ஒருங்கிணைந்த நடத்தையும் ஓர் உதாரணம்: உணவு கிடைக்கும் இடங்களைப் பற்றிய தகவலைத் தேனீக்கள் அசைவுகள் மற்றும் waggle dance போன்ற சைகைகள் மூலம் பகிர்கின்றன. ரோபோட்டிக்ஸ், சரக்கு மேலாண்மை மற்றும் பகிர்ந்த முடிவெடுப்புக்கான யோசனைகளை ஆராய்ச்சியாளர்கள் இத்தகைய அமைப்புகளில் இருந்து ஆராய்கின்றனர்.",
      },
    ],
  },
  {
    slug: "pollinator-syndrome-darwins-moth",
    title: "Pollinator Syndrome and Darwin's Moth",
    titleTa: "மகரந்தச் சேர்க்கை பண்புகளும் டார்வினின் அந்துப்பூச்சியும்",
    label: "Pollination",
    labelTa: "மகரந்தச் சேர்க்கை",
    publishedAt: "3 Apr 2025",
    image: "/media/herland-journal/darwins-moth.png",
    paragraphs: [
      {
        en: "Pollinator syndrome describes flower traits—such as colour, scent, shape, nectar and flowering time—that can attract particular pollinators. These patterns are useful clues, but they are not strict rules: many flowers are visited by more than one kind of pollinator.",
        ta: "மலரின் நிறம், மணம், வடிவம், தேன் மற்றும் பூக்கும் நேரம் போன்றவை குறிப்பிட்ட மகரந்தச் சேர்க்கையாளர்களை ஈர்க்கும் பண்புகளாகும். இவை பயனுள்ள குறிப்புகள்; ஆனால் கடுமையான விதிகள் அல்ல. பல மலர்களை ஒன்றுக்கு மேற்பட்ட வகை உயிரினங்கள் பார்வையிடுகின்றன.",
      },
      {
        en: "Darwin studied the long nectar spur of a Madagascan orchid and predicted that a moth with a very long proboscis could reach it. The later discovery of such a moth became a well-known example of how plant and pollinator adaptations can be linked through evolution.",
        ta: "மடகாஸ்கர் ஆர்க்கிட் மலரின் நீண்ட தேன் குழாயை ஆய்வு செய்த டார்வின், மிக நீண்ட உறிஞ்சும் உறுப்புடைய அந்துப்பூச்சி அதனை அடையக்கூடும் என்று கணித்தார். அத்தகைய அந்துப்பூச்சி பின்னர் கண்டுபிடிக்கப்பட்டது; தாவரமும் மகரந்தச் சேர்க்கையாளரும் பரிணாமத்தில் எவ்வாறு ஒன்றோடொன்று தொடர்புடைய மாற்றங்களை அடைகின்றன என்பதற்கான பிரபலமான எடுத்துக்காட்டு இது.",
      },
    ],
  },
  {
    slug: "bees-attracted-to-light",
    title: "Why Are Some Bees Attracted to Artificial Light?",
    titleTa: "சில தேனீக்கள் செயற்கை ஒளியால் ஈர்க்கப்படுவது ஏன்?",
    label: "Bee behaviour",
    labelTa: "தேனீ நடத்தை",
    publishedAt: "2 Apr 2025",
    image: "/media/herland-journal/bees-and-light.png",
    paragraphs: [
      {
        en: "Most bees are active in daylight, but a few species can forage in low light. Artificial lights may confuse navigation or draw night-flying insects and bees away from their normal routes; the exact response depends on species and conditions.",
        ta: "பெரும்பாலான தேனீக்கள் பகலில் செயல்படுகின்றன; சில இனங்கள் குறைந்த ஒளியிலும் உணவு தேடுகின்றன. செயற்கை விளக்குகள் அவற்றின் வழிசெலுத்தலைக் குழப்பலாம் அல்லது இரவில் பறக்கும் பூச்சிகள் மற்றும் தேனீக்களை இயல்பான பாதையிலிருந்து ஈர்க்கலாம்; இவ்வினை இனம் மற்றும் சூழலைப் பொறுத்தது.",
      },
      {
        en: "Reducing unnecessary outdoor lighting, shielding lamps and switching lights off when not needed can help limit light pollution. If bees gather around a lamp, avoid swatting or handling them and seek local wildlife guidance if there is a safety concern.",
        ta: "தேவையற்ற வெளிப்புற விளக்குகளைக் குறைத்தல், விளக்குகளை மூடுபாதுகாப்புடன் அமைத்தல் மற்றும் தேவையில்லாதபோது அணைத்தல் ஒளி மாசுபாட்டைக் குறைக்க உதவும். விளக்கைச் சுற்றி தேனீக்கள் திரண்டால் அவற்றை அடிக்கவோ கையாளவோ வேண்டாம்; பாதுகாப்புக் கவலை இருந்தால் உள்ளூர் வனவிலங்கு நிபுணரிடம் ஆலோசனை பெறுங்கள்.",
      },
    ],
  },
  {
    slug: "bees-and-pollination",
    title: "The Importance of Bees in Pollination",
    titleTa: "மகரந்தச் சேர்க்கையில் தேனீக்களின் முக்கியத்துவம்",
    label: "Pollination",
    labelTa: "மகரந்தச் சேர்க்கை",
    publishedAt: "1 Apr 2025",
    image: "/media/herland-journal/bee-pollination.png",
    paragraphs: [
      {
        en: "Bees are a diverse group, with more than 20,000 described species worldwide. Honey bees are only a small part of that diversity. Different bees visit different flowers and contribute to the reproduction of wild plants and crops.",
        ta: "உலகம் முழுவதும் 20,000-க்கும் மேற்பட்ட தேனீ இனங்கள் விவரிக்கப்பட்டுள்ளன. தேன் சேகரிக்கும் தேனீக்கள் அந்தப் பன்முகத்தன்மையின் ஒரு சிறிய பகுதி மட்டுமே. பல்வேறு தேனீக்கள் வெவ்வேறு மலர்களைச் சந்தித்து காட்டு தாவரங்களும் பயிர்களும் இனப்பெருக்கம் செய்ய உதவுகின்றன.",
      },
      {
        en: "Some bees, including bumblebees and certain solitary species, use buzz pollination: vibration releases pollen from flowers with tightly held anthers. Protecting diverse nesting sites, flowering plants and pesticide-safe forage supports pollinators beyond managed honey bee colonies.",
        ta: "பம்பிள் தேனீக்கள் மற்றும் சில தனித்துவமாக வாழும் இனங்கள் அதிர்வு மகரந்தச் சேர்க்கையைப் பயன்படுத்துகின்றன; அதிர்வால் இறுக்கமாக உள்ள மகரந்தப்பைகள் திறந்து மகரந்தம் வெளிவரும். பலவகை கூடமைக்கும் இடங்கள், மலரும் தாவரங்கள் மற்றும் பூச்சிக்கொல்லி பாதுகாப்புள்ள உணவுப் பகுதிகளைப் பாதுகாப்பது வளர்க்கப்படும் தேனீக் கூட்டங்களைக் கடந்தும் மகரந்தச் சேர்க்கையாளர்களுக்கு ஆதரவளிக்கிறது.",
      },
    ],
  },
  {
    slug: "why-honey-bees-store-honey",
    title: "Why Honey Bees Make and Store Honey",
    titleTa: "தேனீக்கள் ஏன் தேனை உருவாக்கிச் சேமிக்கின்றன",
    label: "Bee behaviour",
    labelTa: "தேனீ நடத்தை",
    publishedAt: "31 Mar 2025",
    image: "/media/herland-journal/honey-bee-stores.png",
    paragraphs: [
      {
        en: "Honey is a carbohydrate-rich food reserve for a honey bee colony. Workers collect nectar, pass it between bees, add enzymes and reduce its water content before storing it in wax cells.",
        ta: "தேன் என்பது தேனீக் கூட்டத்திற்கான கார்போஹைட்ரேட் நிறைந்த உணவுச் சேமிப்பு. வேலைத் தேனீக்கள் மலர்த் தேனைச் சேகரித்து கூட்டில் பகிர்ந்து, நொதிகளைச் சேர்த்து, நீரளவைக் குறைத்த பிறகு மெழுகு அறைகளில் சேமிக்கின்றன.",
      },
      {
        en: "Stored food helps a colony through periods when flowers are scarce. Colony needs vary by species, climate and season, so responsible beekeeping leaves enough stores for the bees rather than taking the entire harvest.",
        ta: "மலர்கள் குறைவாக இருக்கும் காலங்களில் சேமிக்கப்பட்ட உணவு கூட்டத்திற்கு உதவுகிறது. இனம், காலநிலை மற்றும் பருவத்தைப் பொறுத்து தேவைகள் மாறும்; எனவே பொறுப்பான தேனீ வளர்ப்பு முழுத் தேனையும் எடுக்காமல் கூட்டத்திற்கு போதுமான சேமிப்பை விட்டுச் செல்கிறது.",
      },
    ],
  },
  {
    slug: "honey-bee-colony-losses",
    title: "Understanding Honey Bee Colony Losses",
    titleTa: "தேனீக் கூட்ட இழப்புகளைப் புரிந்துகொள்வது",
    label: "Bee conservation",
    labelTa: "தேனீ பாதுகாப்பு",
    publishedAt: "30 Mar 2025",
    image: "/media/herland-journal/colony-losses.png",
    paragraphs: [
      {
        en: "Reports of managed honey bee colony losses in the United States describe a serious, time-specific challenge. The figures vary by survey, season and region and should not be treated as a direct measure of all wild bee populations or of conditions in India.",
        ta: "அமெரிக்காவில் வளர்க்கப்படும் தேனீக் கூட்ட இழப்புகள் குறித்த அறிக்கைகள் குறிப்பிட்ட காலத்திற்குரிய முக்கிய சவாலை விவரிக்கின்றன. ஆய்வு, பருவம் மற்றும் பிராந்தியத்தைப் பொறுத்து எண்ணிக்கைகள் மாறும்; அவற்றை அனைத்து காட்டு தேனீக்களுக்கோ இந்திய நிலவரத்திற்கோ நேரடியாகப் பொருத்த முடியாது.",
      },
      {
        en: "Colony health can be affected by interacting pressures such as Varroa mites, disease, nutrition, habitat, pesticide exposure, weather and beekeeping practices. Monitoring colonies, protecting diverse forage and using locally relevant research help guide practical responses.",
        ta: "வரோவா பூச்சிகள், நோய்கள், உணவு, வாழிடம், பூச்சிக்கொல்லி தொடர்பு, வானிலை மற்றும் தேனீ வளர்ப்பு முறைகள் ஒன்றுடன் ஒன்று சேர்ந்து கூட்ட ஆரோக்கியத்தைப் பாதிக்கலாம். கூட்டங்களை கண்காணித்தல், பல்வகை உணவுத் தாவரங்களைப் பாதுகாத்தல் மற்றும் உள்ளூர் ஆய்வுகளைப் பயன்படுத்துதல் நடைமுறை நடவடிக்கைகளுக்கு உதவும்.",
      },
    ],
  },
  {
    slug: "nectar-to-honey",
    title: "The Journey from Nectar to Honey",
    titleTa: "மலர்த் தேனிலிருந்து தேனாகும் பயணம்",
    label: "Honey science",
    labelTa: "தேன் அறிவியல்",
    publishedAt: "29 Mar 2025",
    image: "/media/herland-journal/nectar-to-honey.webp",
    paragraphs: [
      {
        en: "Forager bees collect nectar from flowers and carry it in a special crop to the hive. There, the nectar is passed to other workers, and enzymes begin changing its sugars.",
        ta: "உணவு தேடும் தேனீக்கள் மலர்களிலிருந்து தேனைச் சேகரித்து சிறப்பு தேன் பையில் கூட்டிற்கு எடுத்துச் செல்கின்றன. அங்கு மற்ற வேலைத் தேனீக்களுக்கு அது மாற்றப்பட்டு, நொதிகள் சர்க்கரைகளில் மாற்றத்தைத் தொடங்குகின்றன.",
      },
      {
        en: "Bees fan their wings to help evaporate water from the nectar. Once it reaches a suitable consistency, they seal it in wax cells. The flowers available in a place and season influence the honey's flavour, colour and aroma.",
        ta: "தேனிலுள்ள நீர் ஆவியாக தேனீக்கள் இறக்கைகளை விசிறுகின்றன. பொருத்தமான பதம் அடைந்ததும் அதை மெழுகு அறைகளில் மூடுகின்றன. ஒரு இடத்திலும் பருவத்திலும் கிடைக்கும் மலர்கள் தேனின் சுவை, நிறம் மற்றும் மணத்தைப் பாதிக்கின்றன.",
      },
    ],
  },
  {
    slug: "climate-change-and-bees",
    title: "Climate Change and the Need to Protect Bees",
    titleTa: "காலநிலை மாற்றமும் தேனீக்களைப் பாதுகாக்க வேண்டிய அவசியமும்",
    label: "Bee conservation",
    labelTa: "தேனீ பாதுகாப்பு",
    publishedAt: "27 Mar 2025",
    image: "/media/herland-journal/climate-and-bees.webp",
    paragraphs: [
      {
        en: "Changing temperatures and rainfall can shift flowering seasons and alter where plants grow. If blooms and bee activity no longer align, pollinators may have less food at critical times. Heat, drought, floods and habitat loss can add further pressure.",
        ta: "மாறும் வெப்பநிலையும் மழைப்பொழிவும் பூக்கும் பருவத்தையும் தாவரங்கள் வளரும் இடங்களையும் மாற்றலாம். மலர்ச்சி மற்றும் தேனீ செயல்பாடு ஒத்துப்போகாவிட்டால் முக்கிய காலங்களில் உணவு குறையலாம். வெப்பம், வறட்சி, வெள்ளம் மற்றும் வாழிட இழப்பும் கூடுதல் அழுத்தத்தை ஏற்படுத்தலாம்.",
      },
      {
        en: "Planting a variety of locally suitable flowers across seasons, retaining nesting habitat, reducing unnecessary pesticide exposure and protecting water sources can support pollinators. Long-term conservation also depends on local monitoring and climate research.",
        ta: "பருவம் முழுவதும் உள்ளூருக்கு ஏற்ற பலவகை மலர்களை வளர்த்தல், கூடமைக்கும் வாழிடங்களைப் பாதுகாத்தல், தேவையற்ற பூச்சிக்கொல்லி தொடர்பைக் குறைத்தல் மற்றும் நீராதாரங்களைப் பாதுகாத்தல் மகரந்தச் சேர்க்கையாளர்களுக்கு உதவும். நீண்டகால பாதுகாப்புக்கு உள்ளூர் கண்காணிப்பும் காலநிலை ஆய்வும் அவசியம்.",
      },
    ],
  },
  {
    slug: "choosing-pure-honey-india",
    title: "Choosing Honey in India: Origin, Type and Quality",
    titleTa: "இந்தியாவில் தேனைத் தேர்ந்தெடுத்தல்: மூலம், வகை மற்றும் தரம்",
    label: "Buying guide",
    labelTa: "வாங்கும் வழிகாட்டி",
    publishedAt: "26 Mar 2025",
    image: "/media/herland-journal/honey-buying-guide.jpeg",
    paragraphs: [
      {
        en: "Honey in India varies with floral source, region, season and bee species. Multifloral and unifloral describe the pollen and nectar sources; wild honey and hive-harvested honey also differ in how the colony is housed and how the product is collected.",
        ta: "இந்தியத் தேனின் தன்மை மலர்மூலம், பிராந்தியம், பருவம் மற்றும் தேனீ இனத்தைப் பொறுத்து மாறும். பல்மலர் மற்றும் ஒருமலர் வகைகள் மகரந்தம் மற்றும் தேன் சேகரித்த மூலங்களைச் சுட்டுகின்றன; காட்டு தேனும் வளர்க்கப்பட்ட கூட்டிலிருந்து பெறும் தேனும் கூட்டம் வாழும் முறையிலும் சேகரிப்பிலும் மாறுபடுகின்றன.",
      },
      {
        en: "There is no single best honey for everyone. Check the producer, origin, ingredients, pack size and batch report, and ask how the honey was handled. Colour, thickness, a flame test or a water test cannot confirm purity on their own.",
        ta: "அனைவருக்கும் பொருந்தும் ஒரே சிறந்த தேன் இல்லை. தயாரிப்பாளர், மூலம், உட்பொருட்கள், பொதி அளவு மற்றும் தொகுதி அறிக்கையைச் சரிபார்த்து, தேன் எவ்வாறு கையாளப்பட்டது என்று கேளுங்கள். நிறம், கெட்டித்தன்மை, தீச் சோதனை அல்லது நீர்ச் சோதனை மட்டும் தூய்மையை உறுதிப்படுத்தாது.",
      },
    ],
  },
  {
    slug: "why-honey-keeps",
    title: "Why Honey Keeps So Well: The Science of Storage",
    titleTa: "தேன் நீண்டகாலம் கெடாமல் இருப்பதன் அறிவியல்",
    label: "Honey science",
    labelTa: "தேன் அறிவியல்",
    publishedAt: "26 Mar 2025",
    image: "/media/herland-journal/honey-preservation.jpg",
    paragraphs: [
      {
        en: "Honey's high sugar concentration, low available water and natural acidity make it difficult for many microorganisms to grow when it is properly harvested and stored. These properties help explain its long keeping quality.",
        ta: "தேனில் அதிக சர்க்கரைச் செறிவு, குறைந்த கிடைக்கக்கூடிய நீர் மற்றும் இயற்கையான அமிலத்தன்மை இருப்பதால், சரியாக அறுவடை செய்து சேமிக்கும்போது பல நுண்ணுயிர்கள் வளர்வது கடினமாகிறது. இதுவே தேன் நீண்டகாலம் நிலைத்திருப்பதற்கான காரணங்களில் ஒன்று.",
      },
      {
        en: "Honey is not immune to quality changes: moisture entering an open jar can encourage fermentation, and heat or light can affect flavour. Keep it sealed and dry. An old or archaeological jar should not be assumed safe to eat simply because honey can keep well.",
        ta: "தேனில் தரமாற்றம் ஏற்படாது என்று சொல்ல முடியாது: திறந்த பாத்திரத்தில் ஈரப்பதம் புகுந்தால் புளிப்பு ஏற்படலாம்; வெப்பமும் ஒளியும் சுவையை மாற்றலாம். மூடியும் உலர்ந்தும் சேமிக்கவும். தேன் நீண்டகாலம் நிலைக்கும் என்பதற்காக பழமையான அல்லது தொல்லியல் பாத்திரத்தில் உள்ள தேன் உண்பதற்கு பாதுகாப்பானது என்று கருதக்கூடாது.",
      },
    ],
  },
  {
    slug: "what-honey-bees-eat",
    title: "What Do Honey Bees Eat?",
    titleTa: "தேனீக்கள் என்ன உண்கின்றன?",
    label: "Bee biology",
    labelTa: "தேனீ உயிரியல்",
    publishedAt: "26 Mar 2025",
    image: "/media/herland-journal/bee-diet.webp",
    paragraphs: [
      {
        en: "Nectar supplies carbohydrates for adult bees, while pollen provides protein, fats and other nutrients needed for brood and colony development. Bees also collect water, which is important for cooling the hive and other colony needs.",
        ta: "மலர்த் தேன் முதிர்ந்த தேனீக்களுக்கு கார்போஹைட்ரேட்டை வழங்குகிறது; மகரந்தம் குஞ்சுகள் மற்றும் கூட்ட வளர்ச்சிக்குத் தேவையான புரதம், கொழுப்பு மற்றும் பிற ஊட்டச்சத்துகளை அளிக்கிறது. கூட்டத்தை குளிர்வித்தல் உள்ளிட்ட தேவைகளுக்காக தேனீக்கள் நீரையும் சேகரிக்கின்றன.",
      },
      {
        en: "Worker bees feed larvae with glandular secretions and food brought into the hive; a queen larva receives a specialised diet. Planting diverse, pesticide-safe flowers and maintaining clean water sources helps provide bees with dependable forage.",
        ta: "வேலைத் தேனீக்கள் சுரப்புகளையும் கூட்டிற்கு கொண்டுவரும் உணவையும் குஞ்சுகளுக்கு வழங்குகின்றன; ராணித் தேனீக் குஞ்சுக்கு தனிப்பட்ட உணவு கிடைக்கிறது. பல்வகை பூச்சிக்கொல்லி பாதுகாப்புள்ள மலர்களை வளர்த்தலும் சுத்தமான நீராதாரங்களைப் பேணுதலும் தேனீக்களுக்கு நம்பகமான உணவளிக்க உதவும்.",
      },
    ],
  },
  {
    slug: "honey-crystallisation",
    title: "Understanding Crystallisation in Natural Honey",
    titleTa: "இயற்கைத் தேனில் படிகமாதலைப் புரிந்துகொள்வது",
    label: "Honey science",
    labelTa: "தேன் அறிவியல்",
    publishedAt: "25 Mar 2025",
    image: "/media/herland-journal/honey-crystallisation.webp",
    paragraphs: [
      {
        en: "Crystallisation happens when glucose in honey separates from the liquid and forms crystals. The ratio of glucose to fructose, floral source, temperature and tiny particles in honey can affect how quickly this happens.",
        ta: "தேனிலுள்ள குளுக்கோஸ் திரவத்திலிருந்து பிரிந்து படிகங்களை உருவாக்கும்போது படிகமாதல் நிகழ்கிறது. குளுக்கோஸ்-ஃப்ரக்டோஸ் விகிதம், மலர்மூலம், வெப்பநிலை மற்றும் தேனில் உள்ள சிறிய துகள்கள் இதன் வேகத்தைப் பாதிக்கலாம்.",
      },
      {
        en: "Crystallised honey is generally still usable and crystallisation alone does not prove purity or spoilage. To soften it, place the closed jar in warm water and stir gently; avoid direct high heat and keep water out of the jar.",
        ta: "படிகமான தேனை பொதுவாகப் பயன்படுத்தலாம்; படிகமாதல் மட்டும் தூய்மையையோ கெட்டுப்போனதையோ நிரூபிக்காது. இளக்க மூடிய பாத்திரத்தை வெதுவெதுப்பான நீரில் வைத்து மெதுவாகக் கலக்கவும்; நேரடி அதிக வெப்பத்தையும் பாத்திரத்திற்குள் நீர் செல்வதையும் தவிர்க்கவும்.",
      },
    ],
  },
  {
    slug: "egyptian-honey-history",
    title: "Ancient Egyptian Honey: History and Preservation",
    titleTa: "பண்டைய எகிப்திய தேன்: வரலாறும் பாதுகாப்பும்",
    label: "Honey history",
    labelTa: "தேன் வரலாறு",
    publishedAt: "24 Mar 2025",
    image: "/media/herland-journal/egyptian-honey.jpg",
    paragraphs: [
      {
        en: "Honey held cultural and practical importance in ancient Egypt and was used as food and in offerings. Sealed vessels and honey-related finds in tombs have helped researchers study beekeeping, trade and food practices of the ancient world.",
        ta: "பண்டைய எகிப்தில் தேன் பண்பாட்டு மற்றும் நடைமுறை முக்கியத்துவம் பெற்றது; உணவாகவும் காணிக்கைகளிலும் பயன்படுத்தப்பட்டது. கல்லறைகளில் கிடைத்த மூடிய பாத்திரங்கள் மற்றும் தேன் தொடர்பான பொருட்கள் பழங்கால தேனீ வளர்ப்பு, வணிகம் மற்றும் உணவுப் பழக்கங்களை ஆய்வு செய்ய உதவுகின்றன.",
      },
      {
        en: "Honey's low moisture and acidity can slow microbial growth, but a historical report that a jar was preserved does not establish that its contents remain safe to eat. In modern homes, store honey in a clean, tightly sealed container and check for signs of moisture or fermentation.",
        ta: "தேனின் குறைந்த ஈரப்பதமும் அமிலத்தன்மையும் நுண்ணுயிர் வளர்ச்சியை மெதுவாக்கலாம்; ஆனால் பழமையான பாத்திரம் பாதுகாக்கப்பட்டது என்ற தகவல் மட்டும் அதன் உள்ளடக்கம் இன்றும் உண்பதற்கு பாதுகாப்பானது என்பதை நிரூபிக்காது. வீட்டில் தேனைச் சுத்தமான, நன்றாக மூடிய பாத்திரத்தில் சேமித்து ஈரப்பதம் அல்லது புளிப்பு அறிகுறிகளை கவனிக்கவும்.",
      },
    ],
  },
  {
    slug: "honey-nutrition",
    title: "Honey's Nutritional Profile: What It Contains",
    titleTa: "தேனின் ஊட்டச்சத்து அமைப்பு: அதில் உள்ளவை",
    label: "Honey and food",
    labelTa: "தேன் மற்றும் உணவு",
    publishedAt: "23 Mar 2025",
    image: "/media/herland-journal/honey-nutrition.jpg",
    paragraphs: [
      {
        en: "Honey is made mostly of sugars and water, with small amounts of other compounds that vary by floral source and processing. Its taste and aroma can be distinctive, but it should be viewed primarily as a sweetener rather than a concentrated source of vitamins or minerals.",
        ta: "தேனில் முக்கியமாக சர்க்கரையும் நீரும் உள்ளன; மலர்மூலம் மற்றும் செயலாக்கத்தைப் பொறுத்து பிற கூறுகள் சிறிய அளவில் மாறுபடும். அதன் சுவையும் மணமும் தனித்துவமாக இருக்கலாம்; இருப்பினும் அதை அதிக வைட்டமின் அல்லது தாதுக்கள் கொண்ட உணவாக அல்ல, முதன்மையாக இனிப்பூட்டியாகவே கருத வேண்டும்.",
      },
      {
        en: "Honey is not a cure or a replacement for medical care, and it still contributes sugars to the diet. Use it in moderation; do not give honey to children under 12 months. Discuss nutrition or health questions with a qualified healthcare professional.",
        ta: "தேன் நோய்க்கான சிகிச்சையோ மருத்துவப் பராமரிப்புக்கான மாற்றோ அல்ல; அது உணவில் சர்க்கரையைச் சேர்க்கிறது. அளவோடு பயன்படுத்துங்கள்; 12 மாதங்களுக்குக் குறைவான குழந்தைகளுக்கு தேன் கொடுக்க வேண்டாம். ஊட்டச்சத்து அல்லது உடல்நலக் கேள்விகளுக்கு தகுதியான மருத்துவ நிபுணரை அணுகவும்.",
      },
    ],
  },
  {
    slug: "honey-bee-species-india",
    title: "Understanding Honey Bee Species in India",
    titleTa: "இந்தியத் தேனீ இனங்களைப் புரிந்துகொள்வது",
    label: "Bee biodiversity",
    labelTa: "தேனீப் பன்முகத்தன்மை",
    publishedAt: "1 Jan 2025",
    image: "/media/herland-journal/indian-bee-species.png",
    paragraphs: [
      {
        en: "India is home to a wide diversity of bees. Honey bee species found in the region include the Indian hive bee (Apis indica), Asian hive bee (Apis cerana), rock bee (Apis dorsata) and little bee (Apis florea), alongside other honey bees and many solitary species.",
        ta: "இந்தியாவில் பல்வகைத் தேனீக்கள் வாழ்கின்றன. இப்பகுதியில் இந்தியக் கூட்டுத் தேனீ (Apis indica), ஆசியக் கூட்டுத் தேனீ (Apis cerana), பாறைத் தேனீ (Apis dorsata), சிறிய தேனீ (Apis florea) உள்ளிட்ட தேன் சேகரிக்கும் இனங்களும் பல தனித்துவமாக வாழும் இனங்களும் உள்ளன.",
      },
      {
        en: "Honey bees are social and live in colonies, while most bee species are solitary. Their nesting habits, foraging behaviour and roles in pollination differ, so conservation should protect many kinds of bees and their habitats—not only managed honey bee colonies.",
        ta: "தேனீக்கள் சமூகமாகக் கூட்டங்களில் வாழ்கின்றன; ஆனால் பெரும்பாலான தேனீ இனங்கள் தனித்துவமாக வாழ்கின்றன. அவற்றின் கூடமைப்பு, உணவு தேடும் நடத்தை மற்றும் மகரந்தச் சேர்க்கைப் பங்கு மாறுபடும்; எனவே பாதுகாப்பு வளர்க்கப்படும் தேனீக் கூட்டங்களை மட்டுமல்லாமல் பலவகை தேனீக்களையும் அவற்றின் வாழிடங்களையும் உள்ளடக்க வேண்டும்.",
      },
    ],
  },
];
