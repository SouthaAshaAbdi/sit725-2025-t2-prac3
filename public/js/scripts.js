const cardList = [
  {
    title: "Spider 1",
    image: "images/spider1.png",
    link: "About Spider 1",
    description: "This is Spider 1, known for its agility and web strength."
  },
  {
    title: "Spider 2",
    image: "images/spider2.png",
    link: "About Spider 2",
    description: "Spider 2 is commonly found in rainforests and builds massive webs."
  },
  {
    title: "Spider 3",
    image: "images/spider3.png",
    link: "About Spider 3",
    description: "Spider 3 has unique patterns on its back for camouflage."
  },
  {
    title: "Spider 4",
    image: "images/spider4.png",
    link: "About Spider 4",
    description: "Spider 4 is a desert species, surviving in extreme heat."
  }
];
const clickMe = () => {
  alert("Fill in the form!");
};
const submitForm = () => {
  let formData = {};
  formData.first_name = $("#first_name").val();
  formData.last_name = $("#last_name").val();
  formData.password = $("#password").val();
  formData.email = $("#email").val();
  console.log("Form Data Submitted: ", formData);
};
const addCards = (items) => {
  items.forEach((item) => {
    let itemToAppend =
      '<div class="col s4 center-align">' +
      '<div class="card medium"><div class="card-image waves-effect waves-block waves-light"><img class="activator" src="' +
      item.image +
      '">' +
      '</div><div class="card-content">' +
      '<span class="card-title activator grey-text text-darken-4">' +
      item.title +
      '<i class="material-icons right">more_vert</i></span><p><a href="#">' +
      item.link +
      "</a></p></div>" +
      '<div class="card-reveal">' +
      '<span class="card-title grey-text text-darken-4">' +
      item.title +
      '<i class="material-icons right">close</i></span>' +
      '<p class="card-text">' +
      item.desciption +
      "</p>" +
      "</div></div></div>";
    $("#card-section").append(itemToAppend);
  });
};
$(document).ready(function () {
  $(".materialboxed").materialbox();
  $("#formSubmit").click(() => {
    submitForm();
  });
  addCards(cardList);
  $(".modal").modal();
});
