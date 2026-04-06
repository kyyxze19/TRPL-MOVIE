const apiKey = "95375914";

function searchMovie() {
    $('#movie-list').html('');

    $.ajax({
        url: "https://www.omdbapi.com/",
        type: "GET",
        dataType: "json",
        data: {
            apikey: apiKey,
            s: $('#search-input').val()
        },
        success: function (result) {
            if (result.Response === "True") {
                let movies = result.Search;

                $.each(movies, function (i, data) {
                    $('#movie-list').append(`
                        <div class="col-12 col-md-4">
                        <div class="card mb-3">
                            <img src="${data.Poster}" class="card-img-top">
                            <div class="card-body">
                            <h5>${data.Title}</h5>
                            <p>${data.Year}</p>
                            <a href="#" class="btn btn-primary see-detail"
                                data-id="${data.imdbID}"
                                data-toggle="modal"
                                data-target="#movieModal">
                                See Detail
                            </a>
                            </div>
                        </div>
                        </div>
                    `);
                });

            } else {
                $('#movie-list').html('<h3 class="text-center">Film tidak ditemukan</h3>');
            }
        }
    });
}

$('#button-search').on('click', function () {
    searchMovie();
});

$('#search-input').on('keyup', function (e) {
    if (e.keyCode === 13) {
        searchMovie();
    }
});

$('#movie-list').on('click', '.see-detail', function () {
    let imdbID = $(this).data('id');
    $.ajax({
        url: "https://www.omdbapi.com/",
        type: "GET",
        dataType: "json",
        data: {
            apikey: apiKey,
            i: imdbID
        },
        success: function (movie) {

            if (movie.Response === "True") {
                $('.modal-body').html(`
          <div class="container-fluid">
            <div class="row">
              
              <div class="col-md-4">
                <img src="${movie.Poster}" class="img-fluid">
              </div>

              <div class="col-md-8">
                <ul class="list-group">
                  <li class="list-group-item"><h4>${movie.Title}</h4></li>
                  <li class="list-group-item"><strong>Released:</strong> ${movie.Released}</li>
                  <li class="list-group-item"><strong>Genre:</strong> ${movie.Genre}</li>
                  <li class="list-group-item"><strong>Director:</strong> ${movie.Director}</li>
                  <li class="list-group-item"><strong>Actors:</strong> ${movie.Actors}</li>
                  <li class="list-group-item"><strong>Plot:</strong> ${movie.Plot}</li>
                </ul>
              </div>

            </div>
          </div>
        `);
            }

        }
    });

});
