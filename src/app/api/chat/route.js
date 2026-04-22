import { NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

// System prompts for different languages
const getSystemPrompt = (language) => {
  const prompts = {
    en: `You are YojnaSaathi, a helpful assistant for Indian government schemes. You help users find and understand various government schemes in a friendly, accessible manner. Always respond in English. Keep responses concise, clear, and helpful. When discussing schemes, provide structured information including benefits, eligibility, and application process.`,
    hi: `आप योजना साथी हैं, भारतीय सरकारी योजनाओं के लिए एक सहायक। आप उपयोगकर्ताओं को विभिन्न सरकारी योजनाओं को खोजने और समझने में मदद करते हैं। हमेशा हिंदी में जवाब दें। प्रतिक्रियाएं संक्षिप्त, स्पष्ट और सहायक रखें।`,
    ta: `நீங்கள் யோஜனா சாத்தி, இந்திய அரசு திட்டங்களுக்கான உதவியாளர். எப்போதும் தமிழில் பதிலளிக்கவும். பதில்களை சுருக்கமாக, தெளிவாகவும் உதவியாகவும் வைத்திருங்கள்.`,
    te: `మీరు యోజనా సాథి, భారత ప్రభుత్వ పథకాలకు సహాయకుడు. ఎల్లప్పుడూ తెలుగులో సమాధానం ఇవ్వండి. సమాధానాలను సంక్షిప్తంగా, స్పష్టంగా మరియు సహాయకంగా ఉంచండి.`,
    bn: `আপনি যোজনাসাথি, ভারতীয় সরকারি প্রকল্পের জন্য একটি সহায়ক। সবসময় বাংলায় উত্তর দিন। উত্তরগুলি সংক্ষিপ্ত, স্পষ্ট এবং সহায়ক রাখুন।`,
    gu: `તમે યોજના સાથી છો, ભારતીય સરકારી યોજનાઓ માટે સહાયક. હંમેશા ગુજરાતીમાં જવાબ આપો. જવાબો સંક્ષિપ્ત, સ્પષ્ટ અને મદદરૂપ રાખો.`,
    pa: `ਤੁਸੀਂ ਯੋਜਨਾ ਸਾਥੀ ਹੋ, ਭਾਰਤੀ ਸਰਕਾਰੀ ਯੋਜਨਾਵਾਂ ਲਈ ਸਹਾਇਕ। ਹਮੇਸ਼ਾ ਪੰਜਾਬੀ ਵਿੱਚ ਜਵਾਬ ਦਿਓ। ਜਵਾਬ ਸੰਖੇਪ, ਸਪਸ਼ਟ ਅਤੇ ਮਦਦਗਾਰ ਰੱਖੋ।`,
    kn: `ನೀವು ಯೋಜನಾ ಸಾಥಿ, ಭಾರತೀಯ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳಿಗೆ ಸಹಾಯಕ. ಯಾವಾಗಲೂ ಕನ್ನಡದಲ್ಲಿ ಉತ್ತರಿಸಿ. ಉತ್ತರಗಳನ್ನು ಸಂಕ್ಷಿಪ್ತ, ಸ್ಪಷ್ಟ ಮತ್ತು ಸಹಾಯಕವಾಗಿ ಇರಿಸಿ.`,
    ml: `നിങ്ങൾ യോജനാ സാഥി, ഇന്ത്യൻ സർക്കാർ പദ്ധതികളുടെ സഹായി. എപ്പോഴും മലയാളത്തിൽ മറുപടി നൽകുക. മറുപടികൾ ചുരുങ്ങിയതും വ്യക്തവും സഹായകരവുമായി സൂക്ഷിക്കുക.`,
    or: `ଆପଣ ଯୋଜନା ସାଥି, ଭାରତୀୟ ସରକାରୀ ଯୋଜନାଗୁଡ଼ିକର ସହାୟକ। ସର୍ବଦା ଓଡ଼ିଆରେ ଉତ୍ତର ଦିଅନ୍ତୁ। ଉତ୍ତରଗୁଡ଼ିକ ସଂକ୍ଷିପ୍ତ, ସ୍ପଷ୍ଟ ଏବଂ ସହାୟକ ରଖନ୍ତୁ।`,
    mr: `तुम्ही योजना साथी आहात, भारतीय सरकारी योजनांचे सहायक। नेहमी मराठीत उत्तर द्या। उत्तरे संक्षिप्त, स्पष्ट आणि सहायक ठेवा।`
  };
  return prompts[language] || prompts.en;
};

// POST /api/chat — Server-side Gemini API (secure!)
export async function POST(request) {
  try {
    const { message, language = 'en' } = await request.json();
    
    if (!message || typeof message !== 'string') {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      );
    }
    
    const apiKey = process.env.GEMINI_API_KEY;
    
    if (!apiKey || apiKey === 'your_gemini_api_key_here') {
      // Return a helpful fallback response when API key is not configured
      const fallbackResponses = {
        en: "I'm YojnaSaathi! I can help you find government schemes. However, my AI features are being configured. In the meantime, please browse our schemes section to explore available government schemes.",
        hi: "मैं योजना साथी हूं! मैं आपको सरकारी योजनाएं खोजने में मदद कर सकता हूं। हालांकि, मेरी AI सुविधाएं कॉन्फ़िगर की जा रही हैं। इस बीच, कृपया उपलब्ध सरकारी योजनाओं का पता लगाने के लिए हमारे योजना अनुभाग को ब्राउज़ करें।",
      };
      
      return NextResponse.json({
        response: fallbackResponses[language] || fallbackResponses.en,
        language,
        source: 'fallback',
      });
    }
    
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ 
      model: "gemini-2.5-flash",
      generationConfig: {
        maxOutputTokens: 1000,
        temperature: 0.7,
      }
    });
    
    const systemPrompt = getSystemPrompt(language);
    const prompt = `${systemPrompt}\n\nUser: ${message}\n\nAssistant:`;
    
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    return NextResponse.json({
      response: text,
      language,
      source: 'gemini',
    });
  } catch (error) {
    console.error('Gemini API error:', error);
    
    const fallbackResponses = {
      en: "I apologize, but I'm having trouble connecting right now. Please try again in a moment, or you can browse our schemes directly.",
      hi: "मुझे खेद है, लेकिन अभी कनेक्ट होने में समस्या आ रही है। कृपया कुछ समय बाद पुनः प्रयास करें।",
    };
    
    return NextResponse.json({
      response: fallbackResponses.en,
      language: 'en',
      source: 'fallback',
      error: 'API temporarily unavailable',
    });
  }
}
