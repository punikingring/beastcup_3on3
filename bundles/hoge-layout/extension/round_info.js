/*☆*/
module.exports.round_infofunction = function (nodecg, config) {
    nodecg.listenFor('round_info', 'hoge-layout', (data, callback) => {
        const round_info_input = data;
        const round_info = nodecg.Replicant("round-info");
        round_info.value = round_info_input.round_info_input;
    });
};
