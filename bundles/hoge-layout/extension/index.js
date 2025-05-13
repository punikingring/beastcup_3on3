const { node } = require("webpack");

//index.js 以外のjsファイル(関数)を読み込む
module.exports = function (nodecg) {
    const lose_buttonModule = require("./lose_button");
    const search_teamModule = require("./search_team");
    const search_teamModule_wakodo = require("./search_team_wakodo");
    const change_round_infoModule = require("./round_info");

    lose_buttonModule.apply_blackfunction(nodecg);
    search_teamModule.serach_teamfunction(nodecg);
    search_teamModule_wakodo.serach_teamfunction(nodecg);
    change_round_infoModule.round_infofunction(nodecg);
};


/*☆このように複数module.export書くと下に書いたものに上書きされる
module.exports = function (nodecg) {
    const lose_buttonModule = require("./lose_button");
    lose_buttonModule.apply_blackfunction(nodecg);
}*/
