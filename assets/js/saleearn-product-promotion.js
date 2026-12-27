/* Product-specific promotion chooser and bilingual guided setup. */
(() => {
  'use strict';

  const safe = value => String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
  const state = { productId: '', channel: '', step: 0, root: null, previousFocus: null, lang: 'en' };
  try {
    const saved = localStorage.getItem('se-promo-language');
    if (saved === 'en' || saved === 'hi') state.lang = saved;
  } catch {}

  const text = {
    en: {
      kicker: 'YOUR PRODUCT · YOUR NEXT MOVE',
      chooseTitle: 'Choose where to promote',
      chooseIntro: 'Pick a channel to see a simple, product-specific guide.',
      guideIntro: 'Follow one step at a time. Sale Earn will not publish or send anything for you.',
      close: 'Close promotion guide',
      selectedProduct: 'Selected product',
      channelsLabel: 'Choose a promotion channel',
      website: 'Website ads', websiteText: 'Open the existing Sale Earn ad campaign for this product.', websiteTag: 'Paid promotion',
      instagram: 'Instagram', instagramText: 'Set up comment-to-DM with ChatAutoDM.', instagramTag: 'Reels · Auto-DM',
      youtube: 'YouTube', youtubeText: 'Share a product video or promote it.', youtubeTag: 'Video · Shorts',
      telegram: 'Telegram', telegramText: 'Create a channel and share a product message.', telegramTag: 'Channel · Groups',
      back: '← All channels', stepByStep: 'STEP-BY-STEP',
      preview: 'STEP PREVIEW · EXAMPLE ONLY', previewNote: 'Illustration only — not a live Instagram, ChatAutoDM, or YouTube screen.',
      productTypePreview: 'PRODUCT TYPE PREVIEW', exampleCopy: 'EXAMPLE PROMO COPY',
      productLink: 'Product link for this guide', copyLink: 'Copy link', copyProductLink: 'Copy product link',
      previous: '← Previous', next: 'Next step →', done: 'Done',
      metaRules: 'Meta’s messaging rules ↗', openChatAutoDM: 'Open ChatAutoDM ↗',
      openStudio: 'Open YouTube Studio ↗', youtubePromoteGuide: 'YouTube Promote help ↗',
      stepOf: (current, total) => `STEP ${current} OF ${total}`,
      flowInstagram: 'Product to Reel to comment to direct message',
      flowYouTube: 'Product to video to link to viewers',
      copySuccess: 'Product link copied', copyFailure: 'Could not copy the link',
      missingProduct: 'This product is not available in your store.',
      ownProductsOnly: 'Only your own products can be promoted.',
      afterApproval: 'After approval',
      approvalHint: 'Promotion options unlock after this product is approved.',
      promoteLabel: title => `Promotion options for ${title}`,
      promoteTitle: 'Choose Website, Instagram, YouTube, or Telegram promotion'
    },
    hi: {
      kicker: 'आपका प्रोडक्ट · अगला कदम',
      chooseTitle: 'प्रमोशन का तरीका चुनें',
      chooseIntro: 'अपने प्रोडक्ट के लिए आसान स्टेप-बाय-स्टेप गाइड चुनें।',
      guideIntro: 'एक बार में एक स्टेप करें। Sale Earn आपकी ओर से कुछ पोस्ट या DM नहीं भेजेगा।',
      close: 'प्रमोशन गाइड बंद करें',
      selectedProduct: 'चुना हुआ प्रोडक्ट',
      channelsLabel: 'प्रमोशन का तरीका चुनें',
      website: 'वेबसाइट विज्ञापन', websiteText: 'इस प्रोडक्ट का Sale Earn विज्ञापन कैंपेन खोलें।', websiteTag: 'पेड प्रमोशन',
      instagram: 'Instagram', instagramText: 'ChatAutoDM में कमेंट से DM सेट करें।', instagramTag: 'रील · ऑटो DM',
      youtube: 'YouTube', youtubeText: 'प्रोडक्ट वीडियो शेयर करें या उसका प्रमोशन करें।', youtubeTag: 'वीडियो · Shorts',
      telegram: 'Telegram', telegramText: 'चैनल बनाएं और प्रोडक्ट मैसेज शेयर करें।', telegramTag: 'चैनल · ग्रुप',
      back: '← सभी तरीके', stepByStep: 'स्टेप-बाय-स्टेप',
      preview: 'स्टेप प्रीव्यू · उदाहरण', previewNote: 'यह उदाहरण है, Instagram, ChatAutoDM या YouTube की लाइव स्क्रीन नहीं।',
      productTypePreview: 'प्रोडक्ट टाइप प्रीव्यू', exampleCopy: 'प्रमोशन मैसेज का उदाहरण',
      productLink: 'इस गाइड का प्रोडक्ट लिंक', copyLink: 'लिंक कॉपी करें', copyProductLink: 'प्रोडक्ट लिंक कॉपी करें',
      previous: '← पिछला', next: 'अगला स्टेप →', done: 'पूरा',
      metaRules: 'Meta के मैसेजिंग नियम ↗', openChatAutoDM: 'ChatAutoDM खोलें ↗',
      openStudio: 'YouTube Studio खोलें ↗', youtubePromoteGuide: 'YouTube Promote की मदद ↗',
      stepOf: (current, total) => `स्टेप ${current} / ${total}`,
      flowInstagram: 'प्रोडक्ट → रील → कमेंट → डायरेक्ट मैसेज',
      flowYouTube: 'प्रोडक्ट → वीडियो → लिंक → दर्शक',
      copySuccess: 'प्रोडक्ट लिंक कॉपी हो गया', copyFailure: 'लिंक कॉपी नहीं हो सका',
      missingProduct: 'यह प्रोडक्ट आपके स्टोर में उपलब्ध नहीं है।',
      ownProductsOnly: 'आप सिर्फ अपने प्रोडक्ट का प्रमोशन कर सकते हैं।',
      afterApproval: 'मंज़ूरी के बाद',
      approvalHint: 'मंज़ूरी मिलने के बाद प्रमोशन के विकल्प खुलेंगे।',
      promoteLabel: title => `${title} के प्रमोशन विकल्प`,
      promoteTitle: 'वेबसाइट, Instagram, YouTube या Telegram प्रमोशन चुनें'
    }
  };

  const guideText = {
    en: {
      instagram: {
        intro: 'Send interested people the right product link after they comment on your Instagram post.',
        steps: [
          {
            title: 'Connect your Instagram account',
            body: 'Open ChatAutoDM and connect the Instagram Business or Creator account you use for this post. Follow the secure connection flow; never share your Instagram password with anyone.',
            tip: 'ChatAutoDM says it connects through Instagram’s official API and does not ask you to share your password.',
            previewTitle: 'Connect Instagram', previewTop: 'Business or Creator account', previewBottom: 'Secure account connection'
          },
          {
            title: 'Choose a post and comment keyword',
            body: 'Choose the post or Reel you want to use. Set a clear word people can comment, such as LINK, to ask for the product details.',
            tip: 'Tell viewers exactly which word to comment. Avoid unrelated or misleading prompts.',
            previewTitle: 'Choose a post or Reel', previewTop: 'Comment keyword', previewBottom: 'Example keyword: LINK'
          },
          {
            title: 'Write the DM and add your link',
            body: 'Write a short, friendly message that says what the product is. Add this product’s link, then check that it opens the correct listing.',
            tip: 'Be clear about what the buyer gets. Do not promise results you cannot guarantee.',
            previewTitle: 'Your direct message', previewTop: 'Thanks for asking! Here are the product details:', previewBottom: 'Product link added'
          },
          {
            title: 'Test the flow, then switch it on',
            body: 'Review the post, keyword, message, and link in ChatAutoDM. Test it with an account you control. If everything looks right, turn on the automation in ChatAutoDM.',
            tip: 'Check that the DM arrives and the link opens. Follow Instagram and Meta messaging rules.',
            previewTitle: 'Review your automation', previewTop: 'Comment keyword → direct message', previewBottom: 'Test first · Turn on when ready'
          }
        ]
      },
      youtube: {
        intro: 'Show what your product does and give viewers a clear, honest way to find it.',
        steps: [
          {
            title: 'Plan a useful product demo',
            body: 'Start with the problem your product solves. Show a safe preview, explain who it is for, and say clearly what the buyer receives.',
            tip: 'Do not show paid files or promise results the product cannot guarantee.',
            previewTitle: 'Video plan', previewTop: 'Problem · Useful demo', previewBottom: 'Clear buyer expectations'
          },
          {
            title: 'Publish with a clear link',
            body: 'Add the Sale Earn product link to the video description. If available, add it to a pinned comment too. Mention where viewers can find the link.',
            tip: 'Check that the link works and follows YouTube’s current external-link rules.',
            previewTitle: 'Video description', previewTop: 'Product details and link', previewBottom: 'Pinned comment (optional)'
          },
          {
            title: 'Share the video with your audience',
            body: 'Share a short teaser or the full video with people who may find the product useful. Use a title and thumbnail that match what is actually inside.',
            tip: 'Organic sharing does not require an ad budget. Review visits to learn what viewers find useful.',
            previewTitle: 'Share organically', previewTop: 'Short teaser or full video', previewBottom: 'Accurate title and thumbnail'
          },
          {
            title: 'Optional: promote the video',
            body: 'For paid reach, open YouTube Studio, choose an eligible video, and review its audience and budget before starting a promotion.',
            tip: 'This is a paid ad. Check the budget and YouTube’s current requirements before you confirm.',
            previewTitle: 'Optional paid promotion', previewTop: 'Choose audience and video', previewBottom: 'Review budget before launch'
          }
        ]
      }
    },
    hi: {
      instagram: {
        intro: 'Instagram पोस्ट पर कमेंट करने वाले लोगों को सही प्रोडक्ट लिंक भेजें।',
        steps: [
          {
            title: 'Instagram अकाउंट जोड़ें',
            body: 'ChatAutoDM खोलें और वह Instagram Business या Creator अकाउंट जोड़ें जिससे आप पोस्ट करेंगे। सुरक्षित कनेक्शन के निर्देश पूरे करें। अपना Instagram पासवर्ड किसी को न दें।',
            tip: 'ChatAutoDM के अनुसार, कनेक्शन Instagram के आधिकारिक API से होता है और पासवर्ड शेयर करने की ज़रूरत नहीं होती।',
            previewTitle: 'Instagram जोड़ें', previewTop: 'Business या Creator अकाउंट', previewBottom: 'सुरक्षित अकाउंट कनेक्शन'
          },
          {
            title: 'पोस्ट और कमेंट का कीवर्ड चुनें',
            body: 'वह पोस्ट या Reel चुनें जिसे आप प्रमोट करना चाहते हैं। एक आसान शब्द रखें—जैसे LINK—जिसे कमेंट करके लोग प्रोडक्ट की जानकारी मांग सकें।',
            tip: 'लोगों को साफ बताएं कि कौन-सा शब्द कमेंट करना है। भ्रामक बात न लिखें।',
            previewTitle: 'पोस्ट या Reel चुनें', previewTop: 'कमेंट का कीवर्ड', previewBottom: 'उदाहरण: LINK'
          },
          {
            title: 'DM लिखें और लिंक जोड़ें',
            body: 'छोटा और दोस्ताना मैसेज लिखें। उसमें बताएं कि प्रोडक्ट क्या है। इस प्रोडक्ट का लिंक जोड़ें और देखें कि वह सही पेज खोलता है।',
            tip: 'खरीदार को साफ बताएं कि उसे क्या मिलेगा। ऐसे नतीजों का वादा न करें जिनकी गारंटी नहीं है।',
            previewTitle: 'आपका डायरेक्ट मैसेज', previewTop: 'पूछने के लिए धन्यवाद! प्रोडक्ट की जानकारी यहाँ है:', previewBottom: 'प्रोडक्ट लिंक जोड़ा गया'
          },
          {
            title: 'टेस्ट करें, फिर चालू करें',
            body: 'ChatAutoDM में पोस्ट, कीवर्ड, मैसेज और लिंक दोबारा जांचें। अपने कंट्रोल वाले अकाउंट से टेस्ट करें। सब सही हो, तभी ChatAutoDM में ऑटोमेशन चालू करें।',
            tip: 'जांचें कि DM आया और लिंक खुला। Instagram और Meta के मैसेजिंग नियम मानें।',
            previewTitle: 'ऑटोमेशन जांचें', previewTop: 'कमेंट कीवर्ड → डायरेक्ट मैसेज', previewBottom: 'पहले टेस्ट करें · तैयार हों तो चालू करें'
          }
        ]
      },
      youtube: {
        intro: 'प्रोडक्ट को उपयोगी तरीके से दिखाएं और दर्शकों को उसे खोजने का साफ रास्ता दें।',
        steps: [
          {
            title: 'काम का प्रोडक्ट डेमो बनाएं',
            body: 'जिस समस्या का समाधान प्रोडक्ट करता है, उससे शुरू करें। सुरक्षित प्रीव्यू दिखाएं, बताएं कि यह किसके लिए है और खरीदार को क्या मिलेगा।',
            tip: 'पेड फाइलें न दिखाएं और ऐसे नतीजों का वादा न करें जिनकी गारंटी नहीं है।',
            previewTitle: 'वीडियो की योजना', previewTop: 'समस्या · उपयोगी डेमो', previewBottom: 'खरीदार को साफ जानकारी'
          },
          {
            title: 'साफ लिंक के साथ वीडियो पोस्ट करें',
            body: 'Sale Earn प्रोडक्ट लिंक वीडियो के विवरण में जोड़ें। विकल्प हो तो पिन किए गए कमेंट में भी डालें। दर्शकों को बताएं कि लिंक कहां मिलेगा।',
            tip: 'लिंक खोलकर देखें और YouTube के मौजूदा बाहरी लिंक नियम मानें।',
            previewTitle: 'वीडियो का विवरण', previewTop: 'प्रोडक्ट की जानकारी और लिंक', previewBottom: 'पिन किया कमेंट (वैकल्पिक)'
          },
          {
            title: 'वीडियो अपने दर्शकों से शेयर करें',
            body: 'छोटा टीज़र या पूरा वीडियो उन लोगों से शेयर करें जिन्हें प्रोडक्ट काम आ सकता है। शीर्षक और थंबनेल वीडियो की असली जानकारी से मेल खाने चाहिए।',
            tip: 'सामान्य शेयर के लिए विज्ञापन बजट नहीं चाहिए। देखें कि दर्शकों को क्या उपयोगी लगता है।',
            previewTitle: 'सामान्य शेयर', previewTop: 'छोटा टीज़र या पूरा वीडियो', previewBottom: 'सही शीर्षक और थंबनेल'
          },
          {
            title: 'वैकल्पिक: वीडियो का विज्ञापन करें',
            body: 'पैसे देकर ज्यादा लोगों तक पहुंचने के लिए YouTube Studio खोलें। योग्य वीडियो चुनें और प्रमोशन शुरू करने से पहले दर्शक और बजट जांचें।',
            tip: 'यह पेड विज्ञापन है। पुष्टि करने से पहले बजट और YouTube की मौजूदा शर्तें जांचें।',
            previewTitle: 'वैकल्पिक पेड प्रमोशन', previewTop: 'दर्शक और वीडियो चुनें', previewBottom: 'शुरू करने से पहले बजट जांचें'
          }
        ]
      }
    }
  };

  function ownedProduct(id) {
    const product = window.product?.(String(id || ''));
    const seller = window.currentSeller?.();
    return product && seller && String(product.sellerId) === String(seller.id) ? product : null;
  }
  function productUrl(product) {
    const route = `product/${encodeURIComponent(String(product.id))}`;
    try {
      const key=String(product.id)+'\0'+String(product.title||'');
      if(state.urlCache?.key===key && state.urlCache.helper===window.sePrettyUrlForRoute) return state.urlCache.url;
      const fallback=new URL(`/${route}`, location.origin).href;
      const url=window.sePrettyUrlForRoute?.(route) || fallback;
      // Do not cache the ID-only fallback while the public catalog is loading.
      if(url!==fallback) state.urlCache={key,helper:window.sePrettyUrlForRoute,url};
      return url;
    } catch {
      return `${location.origin}/${route}`;
    }
  }
  function copy() { return text[state.lang]; }
  function guide(channel) { return guideText[state.lang][channel]; }
  function channelName(channel) { return copy()[channel]; }
  function productKind(product) {
    const raw = String(product?.category || product?.type || '').trim().toLowerCase();
    if (raw.includes('course')) return { icon: '🎓', key: 'course' };
    if (raw.includes('reel') || raw.includes('content pack')) return { icon: '🎬', key: 'reels' };
    if (raw.includes('edit') || raw.includes('asset')) return { icon: '✂️', key: 'assets' };
    if (raw.includes('template')) return { icon: '🧩', key: 'templates' };
    if (raw.includes('game')) return { icon: '🎮', key: 'games' };
    return { icon: '◈', key: 'digital' };
  }
  const productKinds = {
    en: {
      course: { label: 'Course', comment: 'Comment LINK for course details.', dm: 'Thanks for asking! Here are the course details:', video: 'Add the course link and a clear lesson preview.' },
      reels: { label: 'Reel content pack', comment: 'Comment LINK for Reel pack details.', dm: 'Thanks for asking! Here are the Reel pack details:', video: 'Show a safe Reel preview and add the pack link.' },
      assets: { label: 'Editing assets', comment: 'Comment LINK for editing-asset details.', dm: 'Thanks for asking! Here are the editing-asset details:', video: 'Show a sample edit and explain which assets are included.' },
      templates: { label: 'Templates', comment: 'Comment LINK to see the template pack.', dm: 'Thanks for asking! Here are the template details:', video: 'Show one template example and add the pack link.' },
      games: { label: 'Games', comment: 'Comment LINK for game details.', dm: 'Thanks for asking! Here are the game details:', video: 'Show a suitable game preview and add its product link.' },
      digital: { label: 'Digital product', comment: 'Comment LINK for product details.', dm: 'Thanks for asking! Here are the product details:', video: 'Show a safe product preview and add the product link.' }
    },
    hi: {
      course: { label: 'कोर्स', comment: 'कोर्स की जानकारी के लिए LINK कमेंट करें।', dm: 'पूछने के लिए धन्यवाद! कोर्स की जानकारी यहाँ है:', video: 'कोर्स की साफ झलक दिखाएं और उसका लिंक जोड़ें।' },
      reels: { label: 'रील कंटेंट पैक', comment: 'रील पैक की जानकारी के लिए LINK कमेंट करें।', dm: 'पूछने के लिए धन्यवाद! रील पैक की जानकारी यहाँ है:', video: 'रील का सुरक्षित प्रीव्यू दिखाएं और पैक का लिंक जोड़ें।' },
      assets: { label: 'एडिटिंग एसेट्स', comment: 'एडिटिंग एसेट्स की जानकारी के लिए LINK कमेंट करें।', dm: 'पूछने के लिए धन्यवाद! एडिटिंग एसेट्स की जानकारी यहाँ है:', video: 'एक एडिट का नमूना दिखाएं और शामिल एसेट्स बताएं।' },
      templates: { label: 'टेम्पलेट्स', comment: 'टेम्पलेट पैक देखने के लिए LINK कमेंट करें।', dm: 'पूछने के लिए धन्यवाद! टेम्पलेट्स की जानकारी यहाँ है:', video: 'एक टेम्पलेट का उदाहरण दिखाएं और पैक का लिंक जोड़ें।' },
      games: { label: 'गेम्स', comment: 'गेम की जानकारी के लिए LINK कमेंट करें।', dm: 'पूछने के लिए धन्यवाद! गेम की जानकारी यहाँ है:', video: 'गेम का उपयुक्त प्रीव्यू दिखाएं और प्रोडक्ट लिंक जोड़ें।' },
      digital: { label: 'डिजिटल प्रोडक्ट', comment: 'प्रोडक्ट की जानकारी के लिए LINK कमेंट करें।', dm: 'पूछने के लिए धन्यवाद! प्रोडक्ट की जानकारी यहाँ है:', video: 'प्रोडक्ट की सुरक्षित झलक दिखाएं और लिंक जोड़ें।' }
    }
  };
  function productImage(product) {
    const value = String(product?.image || '').trim();
    if (/^https?:\/\//i.test(value) || /^data:image\/(?:png|jpeg|webp|gif);base64,/i.test(value)) return safe(value);
    return '';
  }
  function productKindData(product) {
    const kind = productKind(product);
    return { ...kind, ...productKinds[state.lang][kind.key] };
  }
  function productArtMarkup(product, className = 'se-promo-product-icon') {
    const image = productImage(product);
    const kind = productKind(product);
    return image
      ? `<span class="${className}"><img src="${image}" alt="" loading="lazy"></span>`
      : `<span class="${className}" aria-hidden="true">${kind.icon}</span>`;
  }

  function close() {
    state.root?.remove();
    state.root = null;
    document.body.classList.remove('se-promo-open');
    try { state.previousFocus?.focus?.({ preventScroll: true }); } catch {}
  }

  function flowMarkup(channel) {
    const t = copy();
    const nodes = channel === 'instagram'
      ? (state.lang === 'hi' ? [['प्रोडक्ट', 'लिंक'], ['Reel', 'पोस्ट'], ['कमेंट', 'कीवर्ड'], ['DM', 'मैसेज']] : [['Product', 'Link'], ['Reel', 'Post'], ['Comment', 'Keyword'], ['DM', 'Message']])
      : (state.lang === 'hi' ? [['प्रोडक्ट', 'डेमो'], ['वीडियो', 'पोस्ट'], ['लिंक', 'विवरण'], ['दर्शक', 'देखें']] : [['Product', 'Demo'], ['Video', 'Post'], ['Link', 'Description'], ['Viewers', 'Watch']]);
    return `<div class="se-promo-flow" aria-label="${safe(channel === 'instagram' ? t.flowInstagram : t.flowYouTube)}">${nodes.map(([title, sub], i) => `<div class="se-promo-flow-node" style="--node-index:${i}"><span>${safe(title)}</span><small>${safe(sub)}</small></div>${i < nodes.length - 1 ? '<span class="se-promo-flow-arrow" aria-hidden="true">→</span>' : ''}`).join('')}</div>`;
  }

  function channelsMarkup(product) {
    const t = copy();
    const kind = productKindData(product);
    const cards = [
      { channel: 'website', icon: '↗', title: t.website, text: t.websiteText, tag: t.websiteTag },
      { channel: 'instagram', icon: '◎', title: t.instagram, text: t.instagramText, tag: t.instagramTag },
      { channel: 'youtube', icon: '▶', title: t.youtube, text: t.youtubeText, tag: t.youtubeTag },
      { channel: 'telegram', icon: '↗', title: t.telegram, text: t.telegramText, tag: t.telegramTag }
    ];
    return `<div class="se-promo-product">${productArtMarkup(product)}<span><small>${safe(t.selectedProduct)}</small><b>${safe(product.title || 'Your product')}</b><em class="se-promo-product-category">${kind.icon} ${safe(kind.label)}</em></span><strong>${safe(window.money?.(product.price || 0) || '')}</strong></div>
      <div class="se-promo-options" role="group" aria-label="${safe(t.channelsLabel)}">${cards.map(card => `<button type="button" class="se-promo-option" data-promo-channel="${card.channel}"><span class="se-promo-option-icon se-promo-icon-${card.channel}" aria-hidden="true">${card.icon}</span><span class="se-promo-option-copy"><b>${safe(card.title)}</b><small>${safe(card.text)}</small></span><span class="se-promo-option-tag">${safe(card.tag)}</span><span class="se-promo-option-arrow" aria-hidden="true">›</span></button>`).join('')}</div>`;
  }

  function stepPreview(item, channel, url, product) {
    const t = copy();
    const kind = productKindData(product);
    const title = item.previewTitle;
    const top = item.previewTop;
    const bottom = item.previewBottom;
    const isInstagram = channel === 'instagram';
    const number = String(state.step + 1).padStart(2, '0');
    const productTitle = String(product.title || (state.lang === 'hi' ? 'आपका प्रोडक्ट' : 'Your product'));
    const sampleTitle = productTitle.length > 58 ? `${productTitle.slice(0, 55)}…` : productTitle;
    const price = window.money?.(product.price || 0) || '';
    const sampleCopy = isInstagram
      ? (state.step === 2 ? `${kind.dm} ${sampleTitle}` : kind.comment)
      : kind.video;
    const extra = isInstagram && state.step === 2
      ? `<div class="se-promo-preview-url">${safe(url)}</div>`
      : isInstagram && state.step === 1
        ? '<div class="se-promo-preview-keyword">LINK</div>'
        : channel === 'youtube' && state.step === 1
          ? `<div class="se-promo-preview-url">${safe(url)}</div>`
          : '';
    return `<section class="se-promo-preview" aria-label="${safe(`${t.preview}. ${title}`)}">
      <div class="se-promo-preview-top"><span class="se-promo-preview-brand">${isInstagram ? 'ChatAutoDM' : 'YouTube'}</span><span class="se-promo-preview-example">${safe(t.preview)}</span></div>
      <div class="se-promo-preview-feature" aria-label="${safe(`${t.productTypePreview}: ${kind.label}`)}">
        ${productArtMarkup(product, 'se-promo-preview-art')}
        <div class="se-promo-preview-feature-copy"><span class="se-promo-preview-category">${kind.icon} ${safe(kind.label)}${price ? ` · ${safe(price)}` : ''}</span><b>${safe(productTitle)}</b></div>
      </div>
      <div class="se-promo-preview-message"><small>${safe(t.exampleCopy)}</small><p>${safe(sampleCopy)}</p></div>
      <div class="se-promo-preview-window"><div class="se-promo-preview-windowbar"><i></i><i></i><i></i><span>${safe(isInstagram ? 'Setup guide' : 'Promotion guide')}</span></div>
        <div class="se-promo-preview-body"><span class="se-promo-preview-number">${number}</span><div class="se-promo-preview-copy"><small>${safe(isInstagram ? 'INSTAGRAM SETUP' : 'VIDEO PROMOTION')}</small><b>${safe(title)}</b></div></div>
        <div class="se-promo-preview-row"><span class="se-promo-preview-check">${state.step === 3 ? '✓' : '•'}</span><span>${safe(top)}</span></div>
        ${extra}
        <div class="se-promo-preview-bottom"><span aria-hidden="true">${state.step === 3 ? '✓' : '→'}</span>${safe(bottom)}</div>
      </div>
      <p class="se-promo-preview-note">${safe(t.previewNote)}</p>
    </section>`;
  }

  function guideMarkup(product, channel) {
    if (channel === 'telegram') return telegramGuide(product);
    const t = copy();
    const data = guide(channel);
    const step = Math.max(0, Math.min(data.steps.length - 1, state.step));
    const item = data.steps[step];
    const url = productUrl(product);
    const action = channel === 'instagram' && step === 0
      ? `<div class="se-promo-action-row"><a class="se-promo-cta" href="https://www.chatautodm.com/ref/H56US3WZ" target="_blank" rel="noopener noreferrer">${safe(t.openChatAutoDM)}</a><button type="button" class="se-promo-copy" data-promo-action="copy">${safe(t.copyProductLink)}</button></div>`
      : channel === 'instagram' && step === 2
        ? `<div class="se-promo-action-row"><button type="button" class="se-promo-copy" data-promo-action="copy">${safe(t.copyProductLink)}</button></div>`
        : channel === 'youtube' && step === 3
          ? `<a class="se-promo-cta" href="https://studio.youtube.com/" target="_blank" rel="noopener noreferrer">${safe(t.openStudio)}</a><a class="se-promo-text-link" href="https://support.google.com/youtube/answer/12199105?hl=en" target="_blank" rel="noopener noreferrer">${safe(t.youtubePromoteGuide)}</a>`
          : '';
    const metaLink = channel === 'instagram' && step === 3
      ? `<a class="se-promo-text-link" href="https://developers.facebook.com/documentation/instagram-platform/private-replies" target="_blank" rel="noopener noreferrer">${safe(t.metaRules)}</a>`
      : '';
    return `<button type="button" class="se-promo-back" data-promo-action="channels">${safe(t.back)}</button>
      <div class="se-promo-guide-heading"><span class="se-promo-guide-icon se-promo-icon-${channel}" aria-hidden="true">${channel === 'instagram' ? '◎' : '▶'}</span><div><span class="se-promo-kicker">${safe(channelName(channel))} · ${safe(t.stepByStep)}</span><h3>${safe(channel === 'instagram' ? (state.lang === 'hi' ? 'ChatAutoDM से Instagram प्रमोशन' : 'Promote with ChatAutoDM') : (state.lang === 'hi' ? 'वीडियो से प्रमोशन' : 'Promote with video'))}</h3><p>${safe(data.intro)}</p></div></div>
      ${flowMarkup(channel)}
      <div class="se-promo-stepper" role="group" aria-label="${safe(t.stepByStep)}">${data.steps.map((x, i) => `<button type="button" class="se-promo-step-dot ${i === step ? 'active' : ''} ${i < step ? 'done' : ''}" data-promo-step="${i}" aria-label="${safe(`${state.lang === 'hi' ? 'स्टेप' : 'Step'} ${i + 1}: ${x.title}`)}" aria-current="${i === step ? 'step' : 'false'}"><span>${i < step ? '✓' : i + 1}</span><small>${safe(x.title)}</small></button>`).join('')}</div>
      <article class="se-promo-step-card" aria-live="polite"><span class="se-promo-step-count">${safe(t.stepOf(step + 1, data.steps.length))}</span><h4>${safe(item.title)}</h4><p>${safe(item.body)}</p><div class="se-promo-tip"><span aria-hidden="true">✦</span>${safe(item.tip)}</div>${stepPreview(item, channel, url, product)}${action}${metaLink}</article>
      <div class="se-promo-link-card"><div><small>${safe(t.productLink)}</small><code>${safe(url)}</code></div><button type="button" class="se-promo-copy" data-promo-action="copy">${safe(t.copyLink)}</button></div>
      <div class="se-promo-guide-nav"><button type="button" class="se-promo-nav-secondary" data-promo-action="previous" ${step === 0 ? 'disabled' : ''}>${safe(t.previous)}</button><span>${safe(t.stepOf(step + 1, data.steps.length))}</span><button type="button" class="se-promo-nav-primary" data-promo-action="next" ${step === data.steps.length - 1 ? 'disabled' : ''}>${safe(step === data.steps.length - 1 ? t.done : t.next)}</button></div>`;
  }

  // Telegram copy is generated locally from listing data; no message is sent automatically.
  function telegramDraft(product, tg) {
    const hi = tg.language === 'hi', hinglish = tg.language === 'hinglish';
    const name = String(product.title || (hi ? 'आपका प्रोडक्ट' : 'Your product'));
    const price = product.price !== '' && product.price != null && Number.isFinite(Number(product.price)) ? (window.money?.(product.price) || `₹${Number(product.price).toFixed(2)}`) : (hi ? 'लिस्टिंग में देखें' : hinglish ? 'Listing mein dekhein' : 'See listing');
    const url = productUrl(product);
    const description = String(product.description || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 240);
    const intros = {
      hi: {direct:['📌 प्रोडक्ट की जानकारी','🛒 यह प्रोडक्ट देखें','📦 डिजिटल प्रोडक्ट'],friendly:['👋 आपके लिए कुछ नया','✨ यह आपके काम आ सकता है','💛 एक प्रोडक्ट की झलक'],bright:['✨ आपके लिए एक डिजिटल प्रोडक्ट','🔥 नया प्रोडक्ट देखें','💡 अपने काम के लिए कुछ नया']},
      en: {direct:['📌 Product details','🛒 Explore this product','📦 Digital product'],friendly:['👋 Something new for you','✨ This might be useful','💛 Take a closer look'],bright:['✨ A digital product for you','🔥 Discover this product','💡 Something new for your toolkit']},
      hinglish: {direct:['📌 Product ki details','🛒 Yeh product dekhein','📦 Digital product'],friendly:['👋 Aapke liye kuch naya','✨ Yeh aapke kaam aa sakta hai','💛 Product ki ek jhalak'],bright:['✨ Aapke liye ek digital product','🔥 Naya product dekhein','💡 Apne kaam ke liye kuch naya']}
    };
    const variants = (intros[tg.language] || intros.en)[tg.tone] || intros.en.bright;
    const intro = variants[tg.variant % variants.length];
    if (tg.length === 'short') return hi ? `${intro}\n\n${name}\n💰 कीमत: ${price}\n🛒 जानकारी और खरीदें: ${url}` : hinglish ? `${intro}\n\n${name}\n💰 Keemat: ${price}\n🛒 Details aur khareedne ke liye: ${url}` : `${intro}\n\n${name}\n💰 Price: ${price}\n🛒 Details & purchase: ${url}`;
    // Listing text is kept as supplied, not falsely presented as translated.
    const info = description ? `\n\n${description}` : '';
    return hi ? `${intro}\n\n${name}${info}\n\n💰 कीमत: ${price}\n\n🛒 पूरी जानकारी और खरीदने के लिए:\n${url}\n\nखरीदने से पहले प्रोडक्ट की जानकारी और उपयोग की शर्तें ज़रूर पढ़ें।` : hinglish ? `${intro}\n\n${name}${info}\n\n💰 Keemat: ${price}\n\n🛒 Puri details aur khareedne ke liye:\n${url}\n\nKhareedne se pehle product details aur istemaal ki shartein zaroor padhein.` : `${intro}\n\n${name}${info}\n\n💰 Price: ${price}\n\n🛒 View details and purchase:\n${url}\n\nPlease review the product details and usage terms before buying.`;
  }
  function telegramGuide(product) {
    const t=copy(), hi=state.lang==='hi', tg=state.telegram, url=productUrl(product);
    const titles=hi?['अपना चैनल बनाएं','चैनल और ग्रुप में शेयर करें','अपना मैसेज तैयार करें']:['Create your channel','Share in channels & groups','Prepare your message'];
    const seller=window.currentSeller?.(), store=String(seller?.name || seller?.storeName || (hi?'अपने स्टोर':'your store'));
    let body='';
    if(state.step===0) body=`<div class="tg-hero"><div class="tg-hero-icon" aria-hidden="true">↗</div><div><small>TELEGRAM · 01</small><h4>${safe(titles[0])}</h4><p>${safe(hi?`Telegram खोलें → New Channel चुनें → अपने स्टोर “${store}” के नाम से चैनल बनाएं। एक साफ़ फोटो और विवरण जोड़ें।`:`Open Telegram → choose New Channel → name it after your store “${store}”. Add a clear photo and description.`)}</p></div></div><div class="tg-note">${safe(hi?'पब्लिक या प्राइवेट चैनल सोच-समझकर चुनें। चैनल आपको खुद बनाना होगा।':'Choose public or private carefully. You create the channel yourself.')}</div><a class="se-promo-cta tg-primary" href="https://telegram.org/" target="_blank" rel="noopener noreferrer">${safe(hi?'Telegram खोलें ↗':'Open Telegram ↗')}</a>`;
    if(state.step===1) body=`<div class="tg-hero"><div class="tg-hero-icon" aria-hidden="true">↗</div><div><small>TELEGRAM · 02</small><h4>${safe(titles[1])}</h4><p>${safe(hi?'अपने चैनल पर पोस्ट करें और सिर्फ उन संबंधित ग्रुप या चैनल में शेयर करें जहां प्रमोशन की अनुमति हो।':'Post to your channel and share only in relevant groups or channels that allow promotions.')}</p></div></div><div class="tg-choice-grid"><div><b>📣 ${safe(hi?'अपना चैनल':'Your channel')}</b><p>${safe(hi?'तस्वीर और मैसेज पोस्ट करें।':'Post the image and message.')}</p></div><div><b>👥 ${safe(hi?'संबंधित ग्रुप':'Relevant groups')}</b><p>${safe(hi?'ग्रुप के नियम पढ़ें और अनुमति लें।':'Read the rules and ask permission.')}</p></div></div><div class="tg-note">${safe(hi?'स्पैम या अनचाहे निजी मैसेज न भेजें। Sale Earn आपकी ओर से कुछ पोस्ट नहीं करता।':'Avoid spam or unsolicited private messages. Sale Earn does not post for you.')}</div>`;
    if(state.step===2) {
      const image=productImage(product);
      body=`<div class="tg-compose-head"><div><small>TELEGRAM · 03</small><h4>${safe(titles[2])}</h4><p>${safe(hi?'प्रोडक्ट का मैसेज जांचें, कॉपी करें और Telegram पर खुद पोस्ट करें।':'Review the product message, copy it and post it yourself on Telegram.')}</p></div><button type="button" class="tg-regenerate" data-tg="assistant" aria-expanded="${tg.assistant}">✦ ${safe(hi?'मैसेज बदलें':'Regenerate')}</button></div><div class="tg-layout"><section class="tg-preview" aria-label="Telegram message preview"><div class="tg-preview-top"><span aria-hidden="true">↗</span><b>${safe(store)}</b><small>${safe(hi?'पोस्ट प्रीव्यू':'POST PREVIEW')}</small></div>${image?`<div class="tg-image"><img src="${image}" alt="${safe(product.title||'Product')}"/><button type="button" data-tg="download" aria-label="Download product image" title="Download product image">↓</button></div>`:`<div class="tg-no-image">${safe(hi?'इस प्रोडक्ट की तस्वीर उपलब्ध नहीं है।':'No product image available.')}</div>`}<label for="tg-message">${safe(hi?'पोस्ट का मैसेज':'Post message')}</label><textarea id="tg-message" rows="10" spellcheck="true">${safe(tg.draft)}</textarea><div class="tg-actions"><button type="button" class="tg-primary" data-tg="copy">${safe(hi?'मैसेज कॉपी करें':'Copy message')}</button><a href="https://web.telegram.org/" target="_blank" rel="noopener noreferrer">${safe(hi?'Telegram खोलें ↗':'Open Telegram ↗')}</a></div><p class="tg-disclaimer">${safe(hi?'भेजने से पहले जानकारी और लिंक जांचें।':'Check the details and link before posting.')}</p><div class="tg-status" role="status" aria-live="polite"></div></section>${tg.assistant?`<aside class="tg-assistant" aria-label="Message assistant"><div class="tg-assistant-title"><span aria-hidden="true">★</span><div><b>${safe(hi?'मैसेज असिस्टेंट':'Message assistant')}</b><small>${safe(hi?'इस प्रोडक्ट के लिए':'For this product')}</small></div><button type="button" data-tg="assistant" aria-label="Close message assistant">×</button></div><p>${safe(hi?'मैं आपके प्रोडक्ट से टेम्पलेट बनाता हूँ। भाषा और लंबाई चुनें या नीचे लिखें।':'I create templates from this listing. Choose a language and length or type below.')}</p><div class="tg-controls"><label>${safe(hi?'भाषा':'Language')}<select data-tg-select="language"><option value="hi" ${tg.language==='hi'?'selected':''}>हिंदी</option><option value="en" ${tg.language==='en'?'selected':''}>English</option><option value="hinglish" ${tg.language==='hinglish'?'selected':''}>Hinglish</option></select></label><label>${safe(hi?'लंबाई':'Length')}<select data-tg-select="length"><option value="short" ${tg.length==='short'?'selected':''}>${safe(hi?'छोटा':'Short')}</option><option value="long" ${tg.length==='long'?'selected':''}>${safe(hi?'बड़ा':'Long')}</option></select></label><label class="tg-tone">${safe(hi?'स्टाइल':'Style')}<select data-tg-select="tone"><option value="bright" ${tg.tone==='bright'?'selected':''}>${safe(hi?'आकर्षक':'Bright')}</option><option value="friendly" ${tg.tone==='friendly'?'selected':''}>${safe(hi?'दोस्ताना':'Friendly')}</option><option value="direct" ${tg.tone==='direct'?'selected':''}>${safe(hi?'सीधा':'Direct')}</option></select></label></div><div class="tg-chat-log" aria-live="polite">${tg.chat.map(m=>`<div class="tg-chat-${m.role}">${safe(m.text)}</div>`).join('')}</div><form class="tg-chat-form"><label class="tg-sr-only" for="tg-chat-input">${safe(hi?'मैसेज के लिए निर्देश':'Message instructions')}</label><input id="tg-chat-input" maxlength="240" placeholder="${safe(hi?'छोटा हिंदी मैसेज बनाओ…':'Try: short English message…')}"/><button type="submit" aria-label="Generate message">→</button></form><button type="button" class="tg-primary tg-full" data-tg="generate">✦ ${safe(hi?'नया मैसेज बनाएं':'Generate new message')}</button></aside>`:''}</div>`;
    }
    return `<button type="button" class="se-promo-back" data-promo-action="channels">${safe(t.back)}</button><div class="tg-heading"><span class="tg-heading-icon" aria-hidden="true">↗</span><div><span class="se-promo-kicker">TELEGRAM · ${safe(t.stepByStep)}</span><h3>${safe(hi?'Telegram पर प्रमोट करें':'Promote on Telegram')}</h3><p>${safe(hi?'तीन आसान स्टेप में अपना प्रोडक्ट शेयर करने के लिए तैयार करें।':'Get your product ready to share in three simple steps.')}</p></div></div><div class="tg-steps" role="group" aria-label="${safe(t.stepByStep)}">${titles.map((title,i)=>`<button type="button" data-promo-step="${i}" aria-current="${i===state.step?'step':'false'}" class="${i===state.step?'active':''}"><span>${i+1}</span><b>${safe(title)}</b></button>`).join('')}</div><article class="tg-card">${body}</article><div class="se-promo-guide-nav"><button type="button" class="se-promo-nav-secondary" data-promo-action="previous" ${state.step===0?'disabled':''}>${safe(t.previous)}</button><span>${safe(t.stepOf(state.step+1,3))}</span>${state.step===2?`<button type="button" class="se-promo-nav-primary" data-promo-action="close">${safe(t.done)}</button>`:`<button type="button" class="se-promo-nav-primary" data-promo-action="next">${safe(t.next)}</button>`}</div>`;
  }
  async function telegramCopy(value) {
    try { if (navigator.clipboard?.writeText) { await navigator.clipboard.writeText(value); return true; } } catch (_) {}
    const area=document.createElement('textarea'); area.value=value; area.style.cssText='position:fixed;left:-9999px'; document.body.appendChild(area); area.select(); let ok=false; try { ok=document.execCommand('copy'); } catch (_) {} area.remove(); return ok;
  }
  async function telegramDownload(product) {
    const status=state.root?.querySelector('.tg-status'), image=state.root?.querySelector('.tg-image img')?.src || '';
    if(!image) return;
    try { const response=await fetch(image); if(!response.ok || response.type==='opaque') throw Error('image unavailable'); const blob=await response.blob(); if(!blob.type.startsWith('image/')) throw Error('not an image'); const temp=URL.createObjectURL(blob), a=document.createElement('a'); a.href=temp; a.download='product-image.'+({ 'image/jpeg':'jpg','image/png':'png','image/webp':'webp','image/gif':'gif' }[blob.type]||'jpg'); document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(temp),10000); if(status)status.textContent=state.lang==='hi'?'तस्वीर डाउनलोड शुरू हुआ।':'Image download started.';
    } catch (_) { if(status) { status.textContent=state.lang==='hi'?'डाउनलोड की अनुमति नहीं मिली। तस्वीर अलग टैब में खोलें और सेव करें। ':'Image download was blocked. Open the image and save it manually. '; const a=document.createElement('a'); a.href=image; a.target='_blank'; a.rel='noopener noreferrer'; a.textContent=state.lang==='hi'?'तस्वीर खोलें':'Open image'; status.appendChild(a); } }
  }
  function telegramRequest(raw) {
    const tg=state.telegram, q=String(raw||'').trim(); if(!q)return;
    tg.chat.push({role:'user',text:q});
    const short=/\b(short|small|chota|chhota|chote|chhote|brief)\b|छोटा|छोटी/i.test(q), long=/\b(long|large|bada|bade|bada|detailed|detail)\b|बड़ा|बड़े|लंबा|विस्तार/i.test(q);
    if(/\b(hinglish|roman hindi)\b/i.test(q)) tg.language='hinglish'; else if(/\b(hindi|hindi me)\b|हिंदी/i.test(q)) tg.language='hi'; else if(/\b(english|angrezi)\b|अंग्रेजी/i.test(q)) tg.language='en';
    if(short)tg.length='short'; else if(long)tg.length='long';
    if(/\b(friendly|dostana)\b|दोस्ताना/i.test(q))tg.tone='friendly'; else if(/\b(direct|simple|seedha)\b|सीधा|सरल/i.test(q))tg.tone='direct'; else if(/\b(bright|catchy|attractive)\b|आकर्षक/i.test(q))tg.tone='bright';
    const recognized=short||long||/\b(friendly|dostana|direct|simple|seedha|bright|catchy|attractive)\b|दोस्ताना|सीधा|सरल|आकर्षक/i.test(q)||/\b(hinglish|hindi|english|angrezi|message|msg|massage|promot|promote|regenerate|generate|another|different|naya|alag|bana|likh|write)\b|हिंदी|अंग्रेजी|मैसेज|संदेश|बनाओ|लिखो/i.test(q);
    if(recognized){ tg.variant++; tg.draft=telegramDraft(ownedProduct(state.productId),tg); tg.chat.push({role:'bot',text:state.lang==='hi'?'नया टेम्पलेट तैयार है। बाईं ओर जांचें और चाहें तो संपादित करें।':'New template ready. Review and edit it in the preview.'}); }
    else tg.chat.push({role:'bot',text:state.lang==='hi'?'मैं अभी टेम्पलेट से मैसेज बनाता हूँ। “छोटा हिंदी” या “long English” लिखें, या नीचे के विकल्प चुनें।':'I use templates for this listing. Try “short Hindi” or “long English”, or use the controls below.'});
    updateTelegramView();
  }

  // Updating only the changed controls avoids rebuilding the dialog, resetting
  // its scroll position, reloading images and repeatedly triggering observers.
  function updateTelegramView() {
    const tg=state.telegram, root=state.root;
    if (!root) return;
    const main=root.querySelector('.se-promo-main'), mainScroll=main?.scrollTop || 0;
    tg.chat=tg.chat.slice(-8);
    const preview=root.querySelector('#tg-message');
    if(preview && preview.value!==tg.draft) preview.value=tg.draft;
    for(const key of ['language','length','tone']) {
      const select=root.querySelector(`[data-tg-select="${key}"]`);
      if(select) select.value=tg[key];
    }
    const log=root.querySelector('.tg-chat-log');
    if(log) {
      const fragment=document.createDocumentFragment();
      for(const message of tg.chat) {
        const item=document.createElement('div');
        item.className=message.role==='user'?'tg-chat-user':'tg-chat-bot';
        item.textContent=message.text;
        fragment.appendChild(item);
      }
      log.replaceChildren(fragment);
      log.scrollTop=log.scrollHeight;
    }
    if(main) main.scrollTop=mainScroll;
  }

  function paint(preserveScroll=false) {
    const mainScroll=preserveScroll ? state.root?.querySelector('.se-promo-main')?.scrollTop : 0;
    const chatScroll=preserveScroll ? state.root?.querySelector('.tg-chat-log')?.scrollTop : 0;
    const product = ownedProduct(state.productId);
    const t = copy();
    if (!product) { close(); window.toast?.(t.missingProduct); return; }
    const channel = state.channel;
    state.root.innerHTML = `<section class="se-promo-dialog" role="dialog" aria-modal="true" aria-labelledby="se-promo-title" tabindex="-1" lang="${state.lang}">
      <header class="se-promo-header"><div><span class="se-promo-kicker">${safe(t.kicker)}</span><h2 id="se-promo-title">${safe(channel ? `${channelName(channel)} ${state.lang === 'hi' ? 'प्रमोशन गाइड' : 'promotion guide'}` : t.chooseTitle)}</h2><p>${safe(channel ? t.guideIntro : t.chooseIntro)}</p></div><div class="se-promo-language" role="group" aria-label="Language"><button type="button" data-promo-lang="en" aria-pressed="${state.lang === 'en'}">EN</button><button type="button" data-promo-lang="hi" aria-pressed="${state.lang === 'hi'}">हिंदी</button></div><button type="button" class="se-promo-close" data-promo-action="close" aria-label="${safe(t.close)}">×</button></header>
      <main class="se-promo-main">${channel ? guideMarkup(product, channel) : channelsMarkup(product)}</main>
    </section>`;
    if(preserveScroll) {
      const main=state.root.querySelector('.se-promo-main'), log=state.root.querySelector('.tg-chat-log');
      if(main) main.scrollTop=mainScroll || 0;
      if(log) log.scrollTop=chatScroll || 0;
    } else state.root.querySelector('.se-promo-dialog')?.focus({ preventScroll: true });
  }

  function copyProductLink() {
    const product = ownedProduct(state.productId);
    if (!product) return;
    const value = productUrl(product);
    const t = copy();
    const fallback = () => {
      const input = document.createElement('textarea');
      input.value = value; input.readOnly = true;
      input.style.cssText = 'position:fixed;left:-9999px;top:0';
      document.body.appendChild(input); input.select();
      const copied = document.execCommand('copy'); input.remove();
      return copied;
    };
    Promise.resolve(navigator.clipboard?.writeText ? navigator.clipboard.writeText(value) : fallback())
      .then(() => window.toast?.(t.copySuccess))
      .catch(() => window.toast?.(fallback() ? t.copySuccess : t.copyFailure));
  }

  function handleClick(event) {
    const tgAction=event.target.closest('[data-tg]')?.dataset.tg;
    if(tgAction) {
      const tg=state.telegram, product=ownedProduct(state.productId);
      if(tgAction==='assistant') { tg.assistant=!tg.assistant; paint(true); state.root.querySelector(tg.assistant?'#tg-chat-input':'[data-tg=assistant]')?.focus({preventScroll:true}); }
      else if(tgAction==='generate') { tg.variant++; tg.draft=telegramDraft(product,tg); tg.chat.push({role:'bot',text:state.lang==='hi'?'नया टेम्पलेट तैयार है।':'New template ready.'}); updateTelegramView(); }
      else if(tgAction==='copy') telegramCopy(tg.draft).then(ok=>{const status=state.root?.querySelector('.tg-status'); if(status)status.textContent=ok?(state.lang==='hi'?'मैसेज कॉपी हो गया।':'Message copied.'):(state.lang==='hi'?'कॉपी नहीं हुआ; मैसेज चुनकर कॉपी करें।':'Could not copy; select the message and copy it.');});
      else if(tgAction==='download') telegramDownload(product);
      return;
    }
    const language = event.target.closest('[data-promo-lang]');
    if (language) {
      state.lang = language.dataset.promoLang === 'hi' ? 'hi' : 'en';
      try { localStorage.setItem('se-promo-language', state.lang); } catch {}
      paint();
      return;
    }
    const channelButton = event.target.closest('[data-promo-channel]');
    if (channelButton) {
      state.channel = channelButton.dataset.promoChannel;
      state.step = 0;
      if(state.channel==='telegram' && !state.telegram.draft) state.telegram.draft=telegramDraft(ownedProduct(state.productId),state.telegram);
      if (state.channel === 'website') {
        const id = state.productId;
        close();
        if (typeof window.openProductBoost === 'function') window.openProductBoost(id);
        else { window.go?.('dashboard/ads'); setTimeout(() => window.openAdCampaign?.({ productId: id }), 100); }
      } else paint();
      return;
    }
    const step = event.target.closest('[data-promo-step]');
    if (step) { state.step = Number(step.dataset.promoStep) || 0; paint(); return; }
    const action = event.target.closest('[data-promo-action]')?.dataset.promoAction;
    if (action === 'close') close();
    else if (action === 'channels') { state.channel = ''; state.step = 0; paint(); }
    else if (action === 'next') { state.step = Math.min(state.channel === 'telegram' ? 2 : guide(state.channel).steps.length - 1, state.step + 1); paint(); }
    else if (action === 'previous') { state.step = Math.max(0, state.step - 1); paint(); }
    else if (action === 'copy') copyProductLink();
  }

  window.seOpenPromotionOptions = function (id) {
    const product = ownedProduct(id);
    if (!product) { window.toast?.(copy().ownProductsOnly); return; }
    close();
    state.productId = String(product.id);
    state.urlCache = null;
    state.telegram={language:state.lang,length:'long',tone:'bright',variant:0,assistant:false,draft:'',chat:[{role:'bot',text:state.lang==='hi'?'नमस्ते! अपने प्रोडक्ट का नया मैसेज बनवाएं।':'Hi! Create a new message for your product.'}]};
    state.channel = '';
    state.step = 0;
    state.previousFocus = document.activeElement;
    state.root = document.createElement('div');
    state.root.id = 'sePromoBackdrop';
    state.root.className = 'se-promo-backdrop';
    state.root.addEventListener('click', event => {
      if (event.target === state.root) close();
      else handleClick(event);
    });
    state.root.addEventListener('input',event=>{if(event.target.id==='tg-message')state.telegram.draft=event.target.value;});
    state.root.addEventListener('change',event=>{const key=event.target.dataset.tgSelect;if(key==='language'||key==='length'||key==='tone')state.telegram[key]=event.target.value;});
    state.root.addEventListener('submit',event=>{if(event.target.matches('.tg-chat-form')){event.preventDefault();const input=event.target.querySelector('input'); const value=input.value; input.value=''; telegramRequest(value);}});
    state.root.addEventListener('keydown', event => { if (event.key === 'Escape') close(); });
    document.body.appendChild(state.root);
    document.body.classList.add('se-promo-open');
    paint();
  };

  const baseProductManagerCard = window.productManagerCard;
  if (typeof baseProductManagerCard === 'function' && !baseProductManagerCard.__sePromotionChooser) {
    const withPromotionChooser = function (product, type) {
      const html = baseProductManagerCard.apply(this, arguments);
      if (type !== 'live' || !product || String(product.sellerId) !== String(window.currentSeller?.()?.id || '')) return html;
      const template = document.createElement('template');
      template.innerHTML = html;
      const boost = template.content.querySelector('.pm-actions .se-boost-button');
      if (!boost) return html;
      const status = String(product.approvalStatus || 'APPROVED').toUpperCase();
      if (status === 'REJECTED') { boost.remove(); return template.innerHTML; }
      if (status !== 'APPROVED' && product.publicLive !== true) {
        boost.disabled = true;
        boost.textContent = copy().afterApproval;
        boost.title = copy().approvalHint;
        boost.removeAttribute('onclick');
        boost.setAttribute('aria-disabled', 'true');
        return template.innerHTML;
      }
      boost.classList.remove('se-boost-button');
      boost.classList.add('se-promo-open-button');
      boost.textContent = '↗ Promote';
      boost.title = copy().promoteTitle;
      boost.setAttribute('aria-label', copy().promoteLabel(String(product.title || 'product')));
      boost.setAttribute('onclick', 'event.stopPropagation();window.seOpenPromotionOptions?.(this.dataset.productId)');
      return template.innerHTML;
    };
    withPromotionChooser.__sePromotionChooser = true;
    window.productManagerCard = withPromotionChooser;
  }
})();
