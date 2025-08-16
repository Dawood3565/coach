$(document).ready(function () {
  var data = [
    {
      avator: "AS",
      Name: "Ali Shahid",
      Muted: "Mobile Dev",
      Email: "Mehwish@mail.com",
      City: "Lahore",
      Education: "Phd Computer Science",
    },
    {
      avator: "TD",
      Name: "Tony Doomsday",
      Muted: "Frontend Dev",
      Email: "Mehwish@mail.com",
      City: "Lahore",
      Education: "Phd Computer Science",
    },
    {
      avator: "D",
      Name: "Dawood",
      Muted: "Full Stack Dev",
      Email: "Mehwish@mail.com",
      City: "Faisalabad",
      Education: "BSc Computer Science",
    },
    {
      avator: "MN",
      Name: "Mehwish Noor",
      Muted: "Mobile Dev",
      Email: "Mehwish@mail.com",
      City: "Lahore",
      Education: "Phd Computer Science",
    },
    {
      avator: "TH",
      Name: "Thanos",
      Muted: "End Game War",
      Email: "thanos123@mail.com",
      City: "Islamabad",
      Education: "Bs(Infinity Stones)",
    },
    {
      avator: "HB",
      Name: "Hulk Banner",
      Muted: "Full Stack Dev",
      Email: "brousebanner@mail.com",
      City: "Islamabad",
      Education: "BScs",
    },
    {
      avator: "NM",
      Name: "Noor Malik",
      Muted: "Mobile Dev",
      Email: "Noor@mail.com",
      City: "Lahore",
      Education: "Fa(IT)",
    },
  ];

  var nomatch = `<span style="color: red;">No Matching Result</span>`;
  if (data.length === 0) {
    $("#noResults").html(nomatch);
  }

  var currentPage = 1;
  var rowsPerPage = 3;
  var filteredData = data;
  function Renderdata(page = 1) {
    var start = (page - 1) * rowsPerPage;
    var end = start + rowsPerPage;
    var paginateddata = filteredData.slice(start, end);

    var tablehtml = `
         <thead>
            <tr>
                <th>Name</th>
                <th>Email</th>
                <th>City</th>
                <th>Education</th>
            </tr>
        </thead>
        <tbody>
        `;
    $.each(paginateddata, function (index, item) {
      tablehtml += `
        <tr>
         <td class="name-cell">
                    <div class="avatar">${item.avator}</div>
                    <div><strong>${item.Name}</strong>
                        <div class="muted">${item.Muted}</div>
                    </div>
                </td>
                <td>${item.Email}</td>
                <td>${item.City}</td>
                <td>${item.Education}</td>
            </tr>
            `;
    });
    tablehtml += `</tbody>`;
    $("#dataTable").html(tablehtml);

    paginated();
  }
  // pageload renderdata
  Renderdata(currentPage);

  function paginated() {
    var totalpages = Math.ceil(filteredData.length / rowsPerPage);
    var paginationHtml = "";

    if (currentPage > 1) {
      paginationHtml += `<button class="prv-btn">Previous</button>`;
    }
    if (currentPage < totalpages) {
      paginationHtml += `<button class="next-btn">Next</button>`;
    }
    $("#pagination").html(paginationHtml);
  }

  $("#searchInput").on("keyup", function () {
    var searchval = $(this).val().toLowerCase();
    var temparray = [];
    var nomatch = `<span style="color: red;">No Matching Result</span>`;
    data.forEach(function (item) {
      var combined = (
        item.Name +
        "" +
        item.Muted +
        "" +
        item.Email +
        "" +
        item.City +
        "" +
        item.Education
      ).toLocaleLowerCase();
      if (combined.includes(searchval)) {
        temparray.push(item);
      }
    });
    filteredData = temparray;

    if (filteredData.length === 0) {
      $("#noResults").html(nomatch);
    } else {
      $("#noResults").html("");
    }

    Renderdata();
  });

  $(document).on("click", ".prv-btn", function () {
    if (currentPage > 1) {
      currentPage--;
      Renderdata(currentPage);
    }
  });
  $(document).on("click", ".next-btn", function () {
    var totalpages = Math.ceil(filteredData.length / rowsPerPage);
    if (currentPage < totalpages) {
      currentPage++;
      Renderdata(currentPage);
    }
  });
});


 
$(document).ready(function(){
    

   $(document).on("click",".box", function () {
    $(this).addClass("active");
    $(".box").not($(this)).removeClass("active");
    $(".accordian-body").not($(this).next()).slideUp();
    $(this).next(".accordian-body").slideToggle();
  });

    $(".addfaq").on("click", function () {
  var que = $("#faq-question").val().trim();
  var ans = $("#faq-answer").val().trim();
   $(".accordian-body").hide();
   $(".box").first().addClass("active");
  if(que === "" || ans === ""){
    alert("Please enter both question and answer!");
    return;
  }
  var acctable = `<div class="accordian-item">`;
  acctable += `
                        <div class="box">
                  <h2 id="accordian-heading">${que}</h2>
                  <span><img class="acc-img" src="down-arrow.png" /></span>
                </div>
                <div class="accordian-body">
                  ${ans}
                </div>
    `;
    acctable+= `</div>`;
    $("#accordian").append(acctable);
    $("#faq-question").val("");
  $("#faq-answer").val("");
});
})

