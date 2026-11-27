import argv from 'node:process'

const arg = process.argv[2]

const disco = arg.split(' ')


disco.forEach((word, index) => {
    const halfword = Math.ceil(word.length / 2);
    const firstHalf = word.slice(0, halfword);
    const secondHalf = word.slice(halfword);
    disco[index] = secondHalf + firstHalf;
})

console.log(disco.join(' '))