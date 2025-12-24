const path = require('path');

//index.js 以外のjsファイル(関数)を読み込む
module.exports = function (nodecg) {
    // 共通設定
    const config = {
        csvPath: path.join(__dirname, '..', 'shared', 'wakodo_251227_test.csv'),
        streamLink: 'https://www.youtube.com/watch?v=hkzxmEac2Yw&t=3s',
        streamLinksub: 'https://www.twitch.tv/vgbootcamp?lang=ja',
        // その他の共通変数をここに追加
    };

    const lose_buttonModule = require("./lose_button");
    const search_teamModule = require("./search_team");
    const search_teamModule_wakodo = require("./search_team_wakodo");
    const change_round_infoModule = require("./round_info");

    lose_buttonModule.apply_blackfunction(nodecg, config);
    search_teamModule.serach_teamfunction(nodecg, config);
    search_teamModule_wakodo.serach_teamfunction(nodecg, config);
    change_round_infoModule.round_infofunction(nodecg, config);
};


/*☆このように複数module.export書くと下に書いたものに上書きされる
module.exports = function (nodecg) {
    const lose_buttonModule = require("./lose_button");
    lose_buttonModule.apply_blackfunction(nodecg);
}*/
