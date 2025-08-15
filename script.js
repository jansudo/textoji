document.addEventListener('DOMContentLoaded', () => {
    const textToEmbed = document.getElementById('text-to-embed');
    const emojiInput = document.getElementById('emoji-input');
    const secretKeyEmbed = document.getElementById('secret-key-embed');
    const embedButton = document.getElementById('embed-button');
    const embedResult = document.getElementById('embed-result');
    const copyButton = document.getElementById('copy-button');

    const emojiToDecode = document.getElementById('emoji-to-decode');
    const secretKeyDecode = document.getElementById('secret-key-decode');
    const decodeButton = document.getElementById('decode-button');
    const decodeResult = document.getElementById('decode-result');
    const emojiContainer = document.getElementById('emoji-container');

    const emojis = ['😀', '😂', '😍', '🤔', '😎', '😭', '😡', '👍', '👎', '❤️'];

    emojis.forEach(emoji => {
        const emojiElement = document.createElement('span');
        emojiElement.textContent = emoji;
        emojiElement.classList.add('emoji');
        emojiElement.addEventListener('click', () => {
            emojiInput.value = emoji;
        });
        emojiContainer.appendChild(emojiElement);
    });

    embedButton.addEventListener('click', () => {
        const text = textToEmbed.value;
        const emoji = emojiInput.value;
        const secretKey = secretKeyEmbed.value;

        if (!text || !emoji || !secretKey) {
            alert('Lütfen gerekli alanları doldurunuz.');
            return;
        }

        if (emoji.length > 2) { // Basic check for a single emoji
            alert('Lütfen tek bir emoji giriniz.');
            return;
        }

        try {
            const encryptedText = encrypt(text, secretKey);
            const resultEmoji = embedTextInEmoji(encryptedText, emoji);
            embedResult.textContent = `Sonuç: ${resultEmoji}`;
        } catch (error) {
            alert(`Metin ekleme hatası: ${error.message}`);
        }
    });

    decodeButton.addEventListener('click', () => {
        const emoji = emojiToDecode.value;
        const secretKey = secretKeyDecode.value;

        if (!emoji || !secretKey) {
            alert('Lütfen gerekli alanları doldurunuz.');
            return;
        }

        try {
            const extractedText = extractTextFromEmoji(emoji);
            const decryptedText = decrypt(extractedText, secretKey);
            decodeResult.textContent = `Sonuç: ${decryptedText}`;
        } catch (error) {
            alert(`Emoji çözme hatası: ${error.message}`);
        }
    });

    copyButton.addEventListener('click', () => {
        const textToCopy = embedResult.textContent.replace('Sonuç: ', '');
        if (textToCopy) {
            navigator.clipboard.writeText(textToCopy)
                .then(() => alert('Kopyalandı!'))
                .catch(err => alert('Kopyalama hatası: ' + err));
        }
    });

    // Placeholder for encryption/decryption and steganography functions
    function encrypt(text, secretKey) {
        return CryptoJS.AES.encrypt(text, secretKey).toString();
    }

    function decrypt(encryptedText, secretKey) {
        const bytes = CryptoJS.AES.decrypt(encryptedText, secretKey);
        const originalText = bytes.toString(CryptoJS.enc.Utf8);
        if (!originalText) {
            throw new Error('Çözme hatası. Şifre anahtarını kontrol ediniz.');
        }
        return originalText;
    }

    const zeroWidthChars = {
        '0': '\u200B', // Zero Width Space
        '1': '\u200C'  // Zero Width Non-Joiner
    };

    const charToZeroWidth = (char) => char.charCodeAt(0).toString(2).padStart(16, '0').split('').map(bit => zeroWidthChars[bit]).join('');
    const zeroWidthToChar = (zw) => String.fromCharCode(parseInt(zw.split('').map(z => z === zeroWidthChars['0'] ? '0' : '1').join(''), 2));

    function embedTextInEmoji(text, emoji) {
        const hiddenText = text.split('').map(charToZeroWidth).join('');
        return emoji + hiddenText;
    }

    function extractTextFromEmoji(emojiWithText) {
        const zeroWidthRegex = new RegExp(`[${zeroWidthChars['0']}${zeroWidthChars['1']}]`, 'g');
        const hiddenChars = emojiWithText.match(zeroWidthRegex);

        if (!hiddenChars) {
            throw new Error('Gizli metin bulunamadı.');
        }

        const hiddenText = hiddenChars.join('');
        let result = '';
        for (let i = 0; i < hiddenText.length; i += 16) {
            result += zeroWidthToChar(hiddenText.substring(i, i + 16));
        }
        return result;
    }
});
