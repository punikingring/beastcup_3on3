module.exports.serach_teamfunction = function (nodecg) {
    nodecg.listenFor('search_team_wakodo', 'hoge-layout', (data, callback) => {
        const { red_team_id, blue_team_id} = data;
 
        const red_team_Replicant = nodecg.Replicant("red-team");
        const blue_team_Replicant = nodecg.Replicant("blue-team");
        const player_1_Replicant = nodecg.Replicant("player1");
        const player_2_Replicant = nodecg.Replicant("player2");
        const player_4_Replicant = nodecg.Replicant("player4");
        const player_5_Replicant = nodecg.Replicant("player5");
        const character_1_Replicant = nodecg.Replicant("character1");
        const character_2_Replicant = nodecg.Replicant("character2");
        const character_4_Replicant = nodecg.Replicant("character4");
        const character_5_Replicant = nodecg.Replicant("character5");
        const player_1_comment_Replicant = nodecg.Replicant("player1_comment");
        const player_2_comment_Replicant = nodecg.Replicant("player2_comment");
        const player_4_comment_Replicant = nodecg.Replicant("player4_comment");
        const player_5_comment_Replicant = nodecg.Replicant("player5_comment");

        //--- csv ---
        //引数の型を変換
        const RedTeamValue = String(red_team_id);
        const BlueTeamValue = String(blue_team_id);
        const fs = require('fs');
        const csv = require('csv-parser');
        const results = [];
        
        //--- csv file path ---
        //☆------------------------☆　入力箇所　☆------------------------☆
        fs.createReadStream("C:\\Users\\R.K\\OneDrive\\デスクトップ\\js tutorial\\nodeCG_tutorial\\bundles\\hoge-layout\\shared\\wakodo_actual.csv")
        .pipe(csv())
        .on('data', (data) => results.push(data))
        .on('end', () => {
            // red team ---
            const red_team_results = results.find(team => team.No === RedTeamValue);
            const red_team_name = red_team_results  ? red_team_results.TeamName : null;
            const red_member1 = red_team_results  ? red_team_results.Member1 : null;
            const red_member2 = red_team_results  ? red_team_results.Member2 : null;
            const red_character1 = red_team_results  ? red_team_results.Character1 : null;
            const red_character2 = red_team_results  ? red_team_results.Character2 : null;
            const red_comment1 = red_team_results  ? red_team_results.Comment1 : null;
            const red_comment2 = red_team_results  ? red_team_results.Comment2 : null;
            // blue team ---
            const blue_team_results = results.find(team => team.No === BlueTeamValue);
            const blue_team_name = blue_team_results  ? blue_team_results.TeamName : null;
            const blue_member1 = blue_team_results  ? blue_team_results.Member1 : null;
            const blue_member2 = blue_team_results  ? blue_team_results.Member2 : null;
            const blue_character1 = blue_team_results  ? blue_team_results.Character1 : null;
            const blue_character2 = blue_team_results  ? blue_team_results.Character2 : null;
            const blue_comment1 = blue_team_results  ? blue_team_results.Comment1 : null;
            const blue_comment2 = blue_team_results  ? blue_team_results.Comment2 : null;
            
            //---Replicant---
            // red team ---
            red_team_Replicant.value = red_team_name;
            player_1_Replicant.value = red_member1;
            player_2_Replicant.value = red_member2;
            character_1_Replicant.value = red_character1;
            character_2_Replicant.value = red_character2;
            player_1_comment_Replicant.value = red_comment1;
            player_2_comment_Replicant.value = red_comment2;
            // blue team ---
            blue_team_Replicant.value = blue_team_name;            
            player_4_Replicant.value = blue_member1;
            player_5_Replicant.value = blue_member2;
            character_4_Replicant.value = blue_character1;
            character_5_Replicant.value = blue_character2;
            player_4_comment_Replicant.value = blue_comment1;
            player_5_comment_Replicant.value = blue_comment2;
        });
    });
};

