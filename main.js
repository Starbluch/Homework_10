class Cipher {
  constructor() {
    this.messages = [];
  }

  addMessage(msg) {
    this.messages.push(msg);
  }

  shiftChar(char, shift) {
    const upperStart = 'А'.charCodeAt(0); 
    const upperEnd = 'Я'.charCodeAt(0);   
    const lowerStart = 'а'.charCodeAt(0);
    const lowerEnd = 'я'.charCodeAt(0); 

    const code = char.charCodeAt(0);

    if (code >= upperStart && code <= upperEnd) {
      const offset = (code - upperStart + shift + 32) % 32;
      return String.fromCharCode(upperStart + offset);
    }

    if (code >= lowerStart && code <= lowerEnd) {
      const offset = (code - lowerStart + shift + 32) % 32;
      return String.fromCharCode(lowerStart + offset);
    }

    return char;
  }

  encodeAll(key) {
    this.messages = this.messages.map(msg =>
      [...msg].map(ch => this.shiftChar(ch, key)).join('')
    );
  }

  decodeAll(key) {
    this.messages = this.messages.map(msg =>
      [...msg].map(ch => this.shiftChar(ch, -key)).join('')
    );
  }
}

const cipher = new Cipher();

cipher.addMessage("Привіт!");
cipher.addMessage("Секретне повідомлення");
cipher.addMessage("Ще один секретний текст.");

console.log("До шифрування:", cipher.messages);

cipher.encodeAll(2);
console.log("Після шифрування:", cipher.messages);

cipher.decodeAll(2);
console.log("Після розшифрування:", cipher.messages);

cipher.encodeAll(5);
console.log("Після шифрування з ключем 5:", cipher.messages);

cipher.decodeAll(5);
console.log("Після розшифрування з ключем 5:", cipher.messages);
