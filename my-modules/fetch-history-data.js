// Cloud Firestoreから所得したデータを表示する
console.log("fetch-history-data.js が読み込まれた");
export const fetchHistoryData = async (getDocs, collection, db) => {
    console.log("fetchHistoryData の中身が実行された");
    let tags =""

    // reportコレクションのデータを所得
    const querySnapshot = await getDocs(collection(db, "reports"));

    //データをテーブル表の形式に合わせてHTMLに挿入
    querySnapshot.forEach((doc)=>{
        console.log(`${doc.id} => ${doc.data()}`);
        tags += `<tr>
                    <td>${doc.data().date}</td>
                    <td>${doc.data().name}</td>
                    <td>${doc.data().work}</td>
                    <td>${doc.data().comment}</td>
                </tr>`
    });
    document.getElementById("js-history").innerHTML = tags;

};