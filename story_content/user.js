function ExecuteScript(strId)
{
  switch (strId)
  {
      case "6ZCKhzAe2fJ":
        Script1();
        break;
      case "6Y9M5d0rL5G":
        Script2();
        break;
      case "6Pn8mPSrcRL":
        Script3();
        break;
      case "6nhhkapjTVk":
        Script4();
        break;
      case "5t3eS5VdxJB":
        Script5();
        break;
  }
}

function Script1()
{
  function kirimData(data){
  var xhr = new XMLHttpRequest();
  xhr.open("POST", "https://script.google.com/macros/s/AKfycbxq9vDQGLI_WGaNp1mNFAGwNkT5ue_67kQfNV_ujPo1PrnN3FatNIguvRFfRhDoIZ0u/exec", true);
  xhr.setRequestHeader("Content-Type", "application/json");
  xhr.send(JSON.stringify(data));
}
}

function Script2()
{
  var player = GetPlayer();
var data = {
  siswaId: player.GetVar("TextEntry18"), // pakai nama button 1 sebagai ID utama
  button: "1",
  Nama_Lengkap: player.GetVar("TextEntry18"),
  IdentifikasiMasalah1: player.GetVar("TextEntry20"),
  IdentifikasiMasalah2: player.GetVar("TextEntry21"),
  IdentifikasiMasalah3: player.GetVar("TextEntry22"),
  RumusanMasalah1: player.GetVar("TextEntry23"),
  RumusanMasalah2: player.GetVar("TextEntry24"),
  mengembangkan1: player.GetVar("TextEntry25"),
  mengembangkan2: player.GetVar("TextEntry56"),
  Evaluasi: player.GetVar("TextEntry26"),
  Kelebihan: player.GetVar("TextEntry27"),
  Kekurangan: player.GetVar("TextEntry28")
};
kirimData(data);
}

function Script3()
{
  var player = GetPlayer();
var data = {
  siswaId: player.GetVar("TextEntry18"), // tetap pakai nama button 1 biar nyatu
  button: "2",
  Nama_Lengkap: player.GetVar("TextEntry19"),
  IdentifikasiMasalah1: player.GetVar("TextEntry29"),
  IdentifikasiMasalah2: player.GetVar("TextEntry30"),
  IdentifikasiMasalah3: player.GetVar("TextEntry31"),
  RumusanMasalah1: player.GetVar("TextEntry32"),
  RumusanMasalah2: player.GetVar("TextEntry33"),
  mengembangkan1: player.GetVar("TextEntry34"),
  mengembangkan2: player.GetVar("TextEntry57"),
  Evaluasi: player.GetVar("TextEntry35"),
  Kelebihan: player.GetVar("TextEntry36"),
  Kekurangan: player.GetVar("TextEntry37")
};
kirimData(data);
}

function Script4()
{
  var player = GetPlayer();
var data = {
  siswaId: player.GetVar("TextEntry18"),
  button: "3",
  Nama_Lengkap: player.GetVar("TextEntry61"),
  IdentifikasiMasalah1: player.GetVar("TextEntry38"),
  IdentifikasiMasalah2: player.GetVar("TextEntry39"),
  IdentifikasiMasalah3: player.GetVar("TextEntry40"),
  RumusanMasalah1: player.GetVar("TextEntry41"),
  RumusanMasalah2: player.GetVar("TextEntry42"),
  mengembangkan1: player.GetVar("TextEntry43"),
  mengembangkan2: player.GetVar("TextEntry58"),
  Evaluasi: player.GetVar("TextEntry44"),
  Kelebihan: player.GetVar("TextEntry45"),
  Kekurangan: player.GetVar("TextEntry46")
};
kirimData(data);
}

function Script5()
{
  var player = GetPlayer();
var data = {
  siswaId: player.GetVar("TextEntry18"),
  button: "4",
  Nama_Lengkap: player.GetVar("TextEntry62"),
  IdentifikasiMasalah1: player.GetVar("TextEntry47"),
  IdentifikasiMasalah2: player.GetVar("TextEntry48"),
  IdentifikasiMasalah3: player.GetVar("TextEntry49"),
  RumusanMasalah1: player.GetVar("TextEntry50"),
  RumusanMasalah2: player.GetVar("TextEntry51"),
  mengembangkan1: player.GetVar("TextEntry52"),
  mengembangkan2: player.GetVar("TextEntry59"),
  Evaluasi: player.GetVar("TextEntry53"),
  Kelebihan: player.GetVar("TextEntry54"),
  Kekurangan: player.GetVar("TextEntry55")
};
kirimData(data);
}

