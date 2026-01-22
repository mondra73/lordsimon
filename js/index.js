var shirts = [
    {id : 1, description: 'LS • Skull With Crown', urlImg:'../img/billetera1.jpg'},
    {id : 2, description: 'LS • Skull With Crown', urlImg:'../img/billetera2.jpg'},
    {id : 3, description: 'LS • Skull With Crown', urlImg:'../img/billetera3.jpg'},
    {id : 4, description: 'LS • Ride or Dies', urlImg:'../img/llavero1.jpg'},
    {id : 5, description: 'LS • Razor • Suela y Negro', urlImg:'../img/llavero2.jpg'},
    {id : 6, description: 'LS • Ride or Dies', urlImg:'../img/llavero3.jpg'},
    {id : 7, description: 'LS • Razor • Bordo', urlImg:'../img/gorra1.jpg'},
    {id : 8, description: 'LS • Razor • Bordo', urlImg:'../img/gorra2.jpg'},
    {id : 9, description: 'LS • Razor • Negro', urlImg:'../img/gorra3.jpg'},
    {id : 10, description: 'LS • Razor • Negro', urlImg:'../img/gorra4.jpg'},
    {id : 11, description: 'LS • Razor • Negro', urlImg:'../img/gorra5.jpg'},
    {id : 12, description: 'LS • Razor • Negro', urlImg:'../img/gorra6.jpg'},
    {id : 13, description: 'LS • Razor • Negro', urlImg:'../img/gorra7.jpg'},
    {id : 14, description: 'LS • Ride or Dies • Suela', urlImg:'../img/gorra8.jpg'},
    {id : 15, description: 'LS • Ride or Dies • Suela', urlImg:'../img/gorra9.jpg'},
    {id : 16, description: 'LS • Ride or Dies • Suela', urlImg:'../img/gorra10.jpg'},
    {id : 17, description: 'LS • Trucker', urlImg:'../img/gorra11.jpg'},
    {id : 18, description: 'LS • Trucker', urlImg:'../img/gorra12.jpg'},
    {id : 19, description: 'LS • Trucker', urlImg:'../img/gorra13.jpg'},
    {id : 20, description: 'LS • Trucker', urlImg:'../img/gorra14.jpg'}
]

function loadShirts(){
    var ulShirts = document.getElementById('listShirts');
    shirts.forEach(item => {
        ulShirts.insertAdjacentHTML("beforeend", 
        '<li class="remera">'+
            '<div class="propiedad-imagen" style="background-image: url('+item.urlImg+');"></div>'+
            '<h2 class="boton-remera sombreado">'+item.description+'</h2>'+
        '</li>'
        )
    })
   

    
}