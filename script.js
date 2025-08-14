document.addEventListener('DOMContentLoaded', () => {
    const textToEmbed = document.getElementById('text-to-embed');
    const emojiInput = document.getElementById('emoji-input');
    const secretKeyEmbed = document.getElementById('secret-key-embed');
    const embedButton = document.getElementById('embed-button');
    const embedResult = document.getElementById('embed-result');

    const emojiToDecode = document.getElementById('emoji-to-decode');
    const secretKeyDecode = document.getElementById('secret-key-decode');
    const decodeButton = document.getElementById('decode-button');
    const decodeResult = document.getElementById('decode-result');

    embedButton.addEventListener('click', () => {
        const text = textToEmbed.value;
        const emoji = emojiInput.value;
        const secretKey = secretKeyEmbed.value;

        if (!text || !emoji || !secretKey) {
            alert('Please fill in all fields for embedding.');
            return;
        }

        if (emoji.length > 2) { // Basic check for a single emoji
            alert('Please enter a single emoji.');
            return;
        }

        try {
            const encryptedText = encrypt(text, secretKey);
            const resultEmoji = embedTextInEmoji(encryptedText, emoji);
            embedResult.textContent = `Result: ${resultEmoji}`;
        } catch (error) {
            alert(`Error embedding text: ${error.message}`);
        }
    });

    decodeButton.addEventListener('click', () => {
        const emoji = emojiToDecode.value;
        const secretKey = secretKeyDecode.value;

        if (!emoji || !secretKey) {
            alert('Please fill in all fields for decoding.');
            return;
        }

        try {
            const extractedText = extractTextFromEmoji(emoji);
            const decryptedText = decrypt(extractedText, secretKey);
            decodeResult.textContent = `Decoded Text: ${decryptedText}`;
        } catch (error) {
            alert(`Error decoding emoji: ${error.message}`);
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
            throw new Error('Decryption failed. Check the secret key.');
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
            throw new Error('No hidden text found.');
        }

        const hiddenText = hiddenChars.join('');
        let result = '';
        for (let i = 0; i < hiddenText.length; i += 16) {
            result += zeroWidthToChar(hiddenText.substring(i, i + 16));
        }
        return result;
    }
});
