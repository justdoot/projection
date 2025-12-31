const BACKGROUND = "#101010"
const FOREGROUND = "#50FF50"

console.log("game: ",game)
game.width = 1200
game.height = 600
const ctx = game.getContext("2d")
console.log("ctx: ",ctx)

function clear()
{
    ctx.fillStyle = BACKGROUND
ctx.fillRect(0,0,game.width,game.height)
}

function point ({x,y})
{
const s = 20;
ctx.fillStyle = FOREGROUND
ctx.fillRect(x-s/2,y-s/2,s,s)
}

function screen(p)
{
    return {
        x: (p.x + 1)/2*game.width,
        y: (1-(p.y + 1)/2)*game.height
    }
    
}

clear()
point(screen({x:0,y:0.5}))