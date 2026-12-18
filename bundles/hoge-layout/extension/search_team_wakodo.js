module.exports.serach_teamfunction = function (nodecg, config) {
    nodecg.listenFor('search_team_wakodo', 'hoge-layout', (data, callback) => {
        const { red_team_id, blue_team_id, streamLink} = data;

        // 元のReplicant名を維持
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
        const player_1_X_Replicant = nodecg.Replicant("player1_x");
        const player_2_X_Replicant = nodecg.Replicant("player2_x");
        const player_4_X_Replicant = nodecg.Replicant("player4_x");
        const player_5_X_Replicant = nodecg.Replicant("player5_x");
        const character_1_type_Replicant = nodecg.Replicant("character1_type");
        const character_2_type_Replicant = nodecg.Replicant("character2_type");
        const character_4_type_Replicant = nodecg.Replicant("character4_type");
        const character_5_type_Replicant = nodecg.Replicant("character5_type");
        // 新しいPro1とPro2のReplicantを追加
        const player_1_pro_Replicant = nodecg.Replicant("player1_pro");
        const player_2_pro_Replicant = nodecg.Replicant("player2_pro");
        const player_4_pro_Replicant = nodecg.Replicant("player4_pro");
        const player_5_pro_Replicant = nodecg.Replicant("player5_pro");
        // Outfit用Replicant（値は "outfit_1"〜"outfit_4" / "drivetech"）
        const character_1_outfit_Replicant = nodecg.Replicant("character1_outfit");
        const character_2_outfit_Replicant = nodecg.Replicant("character2_outfit");
        const character_4_outfit_Replicant = nodecg.Replicant("character4_outfit");
        const character_5_outfit_Replicant = nodecg.Replicant("character5_outfit");

        // CSVのOutfit値を正規化する（空欄・不明値はOutfit1扱い）
        // DriveTechWearの実ファイル番号はキャラごとに違うため、ここでは "drivetech" のまま渡し、
        // グラフィック側で各キャラの最大番号に変換する
        function normalizeOutfit(value) {
            const v = String(value || "").trim();
            if (v === "DriveTechWear") return "drivetech";
            const m = v.match(/^Outfit\s*([1-4])$/i);
            if (m) return "outfit_" + m[1];
            return "outfit_1";
        }

        // CSVの操作タイプを画像ファイル名（C / M）に変換する
        function normalizeType(value) {
            const v = String(value || "").trim();
            if (v === "モダン" || v === "M" || v === "m") return "M";
            return "C"; // クラシック・空欄・その他はC扱い
        }

        //--- csv処理 ---
        // 引数の型を変換
        const RedTeamValue = String(red_team_id);
        const BlueTeamValue = String(blue_team_id);
        const fs = require('fs');
        const csv = require('csv-parser');
        const results = [];
        
        // CSV読み込み処理
        const path = require('path');
        const csvPath = config.csvPath;

        //配信先の読み込み
        let stream_Link;
        switch (streamLink) {
            case 'Paradise':
                stream_Link = config.streamLink;
                break;
            case 'VGBC':
                stream_Link = config.streamLinksub;
                break;
        };
        
        fs.createReadStream(csvPath)
        .pipe(csv())
        .on('data', (data) => results.push(data))
        .on('end', () => {
            // エラーハンドリング追加
            try {
                // red team ---
                const red_team_results = results.find(team => team.No === RedTeamValue);
                
                if (!red_team_results) {
                    nodecg.log.warn(`Red team with ID ${RedTeamValue} not found in CSV`);
                }
                
                const red_team_name = red_team_results?.TeamName || "RED TEAM";
                const red_pro1 = red_team_results?.Pro1 || "";
                const red_member1 = red_team_results?.Menber1 || "Player 1"; // Menberのタイプミスはそのまま維持
                const red_character1 = red_team_results?.Character1 || "Character 1";
                const red_comment1 = red_team_results?.Comment1 || "";
                const red_X1 = red_team_results?.X1 || "";
                const red_type1 = normalizeType(red_team_results?.Type1);
                const red_outfit1 = normalizeOutfit(red_team_results?.Outfit1);
                const red_pro2 = red_team_results?.Pro2 || "";
                const red_member2 = red_team_results?.Menber2 || "Player 2"; // Menberのタイプミスはそのまま維持
                const red_character2 = red_team_results?.Character2 || "Character 2";
                const red_comment2 = red_team_results?.Comment2 || "";
                const red_X2 = red_team_results?.X2 || "";
                const red_type2 = normalizeType(red_team_results?.Type2);
                const red_outfit2 = normalizeOutfit(red_team_results?.Outfit2);

                // blue team ---
                const blue_team_results = results.find(team => team.No === BlueTeamValue);
                
                if (!blue_team_results) {
                    nodecg.log.warn(`Blue team with ID ${BlueTeamValue} not found in CSV`);
                }
                
                const blue_team_name = blue_team_results?.TeamName || "BLUE TEAM";
                const blue_pro1 = blue_team_results?.Pro1 || "";
                const blue_member1 = blue_team_results?.Menber1 || "Player 4"; // Menberのタイプミスはそのまま維持
                const blue_character1 = blue_team_results?.Character1 || "Character 4";
                const blue_comment1 = blue_team_results?.Comment1 || "";
                const blue_X1 = blue_team_results?.X1 || "";
                const blue_type1 = normalizeType(blue_team_results?.Type1);
                const blue_outfit1 = normalizeOutfit(blue_team_results?.Outfit1);
                const blue_pro2 = blue_team_results?.Pro2 || "";
                const blue_member2 = blue_team_results?.Menber2 || "Player 5"; // Menberのタイプミスはそのまま維持
                const blue_character2 = blue_team_results?.Character2 || "Character 5";
                const blue_comment2 = blue_team_results?.Comment2 || "";
                const blue_X2 = blue_team_results?.X2 || "";
                const blue_type2 = normalizeType(blue_team_results?.Type2);
                const blue_outfit2 = normalizeOutfit(blue_team_results?.Outfit2);
                
                // --- Replicantの更新 ---
                // red team ---
                red_team_Replicant.value = red_team_name;
                player_1_pro_Replicant.value = red_pro1;
                player_1_Replicant.value = red_member1;
                character_1_outfit_Replicant.value = red_outfit1;
                character_1_Replicant.value = red_character1;
                player_1_comment_Replicant.value = red_comment1;
                player_1_X_Replicant.value = red_X1;
                character_1_type_Replicant.value = red_type1;
                player_2_pro_Replicant.value = red_pro2;
                player_2_Replicant.value = red_member2;
                character_2_outfit_Replicant.value = red_outfit2;
                character_2_Replicant.value = red_character2;
                player_2_comment_Replicant.value = red_comment2;
                player_2_X_Replicant.value = red_X2;
                character_2_type_Replicant.value = red_type2;
                
                // blue team ---
                blue_team_Replicant.value = blue_team_name;       
                player_4_pro_Replicant.value = blue_pro1;     
                player_4_Replicant.value = blue_member1;
                character_4_outfit_Replicant.value = blue_outfit1;
                character_4_Replicant.value = blue_character1;
                player_4_comment_Replicant.value = blue_comment1;
                player_4_X_Replicant.value = blue_X1;
                character_4_type_Replicant.value = blue_type1;
                player_5_pro_Replicant.value = blue_pro2;
                player_5_Replicant.value = blue_member2;
                character_5_outfit_Replicant.value = blue_outfit2;
                character_5_Replicant.value = blue_character2;
                player_5_comment_Replicant.value = blue_comment2;
                player_5_X_Replicant.value = blue_X2;
                character_5_type_Replicant.value = blue_type2;
                

                // デバッグログ追加
                nodecg.log.info("Team data loaded successfully");
                nodecg.log.debug(`Red team: ${red_team_name}`);
                nodecg.log.debug(`Red player 1: ${red_pro1} ${red_member1}, Character: ${red_character1}`);
                nodecg.log.debug(`Red player 2: ${red_pro2} ${red_member2}, Character: ${red_character2}`);
                nodecg.log.debug(`Blue team: ${blue_team_name}`);
                nodecg.log.debug(`Blue player 1: ${blue_pro1} ${blue_member1}, Character: ${blue_character1}`);
                nodecg.log.debug(`Blue player 2: ${blue_pro2} ${blue_member2}, Character: ${blue_character2}`);
                
                // コールバック処理（成功）
                if (typeof callback === 'function') {
                    callback(null, { 
                        success: true,
                        streamLink: stream_Link,
                        red_team: {
                            team_name: red_team_name,
                            pro1: red_pro1,
                            member1: red_member1,
                            character1: red_character1,
                            comment1: red_comment1,
                            x1: red_X1,
                            type1: red_type1,
                            outfit1: red_outfit1,
                            pro2: red_pro2,
                            member2: red_member2,
                            character2: red_character2,
                            comment2: red_comment2,
                            x2: red_X2,
                            type2: red_type2,
                            outfit2: red_outfit2
                        },
                        blue_team: {
                            team_name: blue_team_name,
                            pro1: blue_pro1,
                            member1: blue_member1,
                            character1: blue_character1,
                            comment1: blue_comment1,
                            x1: blue_X1,
                            type1: blue_type1,
                            outfit1: blue_outfit1,
                            pro2: blue_pro2,
                            member2: blue_member2,
                            character2: blue_character2,
                            comment2: blue_comment2,
                            x2: blue_X2,
                            type2: blue_type2,
                            outfit2: blue_outfit2
                        }
                    });
                }
            } catch (error) {
                nodecg.log.error("Error processing team data:", error);
                
                // コールバック処理（失敗）
                if (typeof callback === 'function') {
                    callback(error);
                }
            }
        }).on('error', (error) => {
            nodecg.log.error("Error reading CSV file:", error);
            
            // コールバック処理（失敗）
            if (typeof callback === 'function') {
                callback(error);
            }
        });
    });
};