/**
 * min以上、max未満の乱数
 * @param {number} min 
 * @param {number} max 
 * @returns 
 */
export function randMinMax(min, max) {
    return Math.floor(Math.random() * (max - min) + min)
}

/**
 * 重複しない整数を生成
 * @param {number} min 以上
 * @param {number} max max未満
 * @param {number} count 整数の個数
 * @returns {number[]} 
 */
export function randomUniques(min, max, count) {
    // ダステンフェルドの重複しない整数を生成
    // https://atmarkit.itmedia.co.jp/ait/articles/1710/11/news019.html
    const randomNums = new Array(max - min);
    for(let i = 0; i < randomNums.length; ++i) {
        randomNums[i] = i + min;
    }

    // countが指定されていない場合は全てを返す
    let splice = true;
    if (count == null) {
        count = randomNums.length;
        splice = false;
    } else {
        // 長さが足りない場合はエラー
        if (count > randomNums.length) {
            throw new Error(`${randomNums.length}個の乱数から${count}個は取り出せません`)
        }
    }

    // ランダムに取り出して先頭へ
    let swapFrom, work;
    for (let swapTo = 0; swapTo < count; ++swapTo) {
        swapFrom = randMinMax(swapTo, randomNums.length);
        
        // swap
        work = randomNums[swapTo];
        randomNums[swapTo] = randomNums[swapFrom];
        randomNums[swapFrom] = work;
    }
    

    // 一部だけ必要な場合はその配列を返す
    if(splice) {
        return randomNums.splice(0, count);
    }

    return randomNums;
}