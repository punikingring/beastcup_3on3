module.exports.serach_teamfunction = function (nodecg, config) {
    nodecg.listenFor('search_team', 'hoge-layout', (data, callback) => {
        const { red_team_id, blue_team_id} = data;
 
        const red_team_Replicant = nodecg.Replicant("red-team");
        const blue_team_Replicant = nodecg.Replicant("blue-team");
        const player_1_Replicant = nodecg.Replicant("player1");
        const player_2_Replicant = nodecg.Replicant("player2");
        const player_3_Replicant = nodecg.Replicant("player3");
        const player_4_Replicant = nodecg.Replicant("player4");
        const player_5_Replicant = nodecg.Replicant("player5");
        const player_6_Replicant = nodecg.Replicant("player6");

        //--- csv ---
        //引数の型を変換
        const RedTeamValue = String(red_team_id);
        const BlueTeamValue = String(blue_team_id);
        const fs = require('fs');
        const csv = require('csv-parser');
        const results = [];
        
        //--- csv file path ---
        //☆------------------------☆　入力箇所　☆------------------------☆
        fs.createReadStream("C:\\Users\\R.K\\OneDrive\\デスクトップ\\js tutorial\\nodeCG_tutorial\\bundles\\hoge-layout\\shared\\BeastCup 3on3_250322.csv")
        .pipe(csv())
        .on('data', (data) => results.push(data))
        .on('end', () => {
            // red team ---
            const red_team_results = results.find(team => team.No === RedTeamValue);
            const red_team_name = red_team_results  ? red_team_results.TeamName : null;
            const red_member1 = red_team_results  ? red_team_results.Member1 : null;
            const red_member2 = red_team_results  ? red_team_results.Member2 : null;
            const red_member3 = red_team_results  ? red_team_results.Member3 : null;
            const red_first_pick = red_team_results  ? red_team_results.FirstPick : null;
            // blue team ---
            const blue_team_results = results.find(team => team.No === BlueTeamValue);
            const blue_team_name = blue_team_results  ? blue_team_results.TeamName : null;
            const blue_member1 = blue_team_results  ? blue_team_results.Member1 : null;
            const blue_member2 = blue_team_results  ? blue_team_results.Member2 : null;
            const blue_member3 = blue_team_results  ? blue_team_results.Member3 : null;
            const blue_first_pick = blue_team_results  ? blue_team_results.FirstPick : null;
            
            //---Replicant---
            // red team ---
            red_team_Replicant.value = red_team_name;
            if(red_first_pick == red_member1){
                player_1_Replicant.value = red_member1;
                player_2_Replicant.value = red_member2;
                player_3_Replicant.value = red_member3;
            }
            else if(red_first_pick == red_member2){
                player_1_Replicant.value = red_member2;
                player_2_Replicant.value = red_member1;
                player_3_Replicant.value = red_member3;
            }
            else{
                player_1_Replicant.value = red_member3;
                player_2_Replicant.value = red_member1;
                player_3_Replicant.value = red_member2;
            }
            
            // blue team ---
            blue_team_Replicant.value = blue_team_name;
            if(blue_first_pick == blue_member1){              
                player_4_Replicant.value = blue_member1;
                player_5_Replicant.value = blue_member2;
                player_6_Replicant.value = blue_member3;
            }
            else if(blue_first_pick == blue_member2){              
                player_4_Replicant.value = blue_member2;
                player_5_Replicant.value = blue_member1;
                player_6_Replicant.value = blue_member3;
            }
            else{              
                player_4_Replicant.value = blue_member3;
                player_5_Replicant.value = blue_member1;
                player_6_Replicant.value = blue_member2;
            }
            
        });
            //callback(null, "callback");
    });
    
};

