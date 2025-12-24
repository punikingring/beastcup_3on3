/*☆*/
module.exports.apply_blackfunction = function (nodecg, config) {
    nodecg.listenFor('lose_button', 'hoge-layout', (data, callback) => {
        const buttonId = data;
        switch (buttonId) {
            case "b-red-l":
                const b_red_l_Replicant = nodecg.Replicant("b-red-l");
                b_red_l_Replicant.value = new Date();
                break;
            case "b-red-c":
                const b_red_c_Replicant = nodecg.Replicant("b-red-c");
                b_red_c_Replicant.value = new Date();
                break;
            case "b-red-r":
                const b_red_r_Replicant = nodecg.Replicant("b-red-r");
                b_red_r_Replicant.value = new Date();
                break;
            case "b-blue-l":
                const b_blue_l_Replicant = nodecg.Replicant("b-blue-l");
                b_blue_l_Replicant.value = new Date();
                break;
            case "b-blue-c":
                const b_blue_c_Replicant = nodecg.Replicant("b-blue-c");
                b_blue_c_Replicant.value = new Date();
                break;
            case "b-blue-r":
                const b_blue_r_Replicant = nodecg.Replicant("b-blue-r");
                b_blue_r_Replicant.value = new Date();
                break;
            default:
                const b_reset_Replicant = nodecg.Replicant("b-reset");
                b_reset_Replicant.value = new Date();
        };
    });
};
