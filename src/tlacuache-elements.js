/* Actualización 23-07-2025 */
// tlacuache-elements.js
import * as tlacu from './tlacuache-modulo.mjs'

if(!customElements.get('tlacuache-terminado')) {
  customElements.define('tlacuache-terminado', class extends HTMLElement {});
}

export class tlacuache_cuartil extends HTMLElement {
    constructor() {
      super();
      // element created
      this.Q 
      this.lim
      this.d=5
      this.dd=1
      this.dim 
      this.xlabel=""
      this.color="black"
    }
    connectedCallback() {
      if(this.querySelector('tlacuache-terminado') || this._terminado) return;
      if(this.Q==null){
        this.innerHTML=`<div><fieldset>
  <legend>tlacuache-cuartil:</legend>
  Sintaxis:<br><br>
  &lt;tlacuache-cuartil  q="<i>Cuartiles</i>" lim="<i>x_min,x_max,step</i>" dim="<i>height,width</i>" xlabel='<i>x label</i>' /&gt; <br><br>
  Ejemplo:<br><br>
  &lt;tlacuache-cuartil  q="" lim="-6,10,2" dim="280,400" xlabel='eje x' /&gt; <br>
  &lt;tlacuache-cuartil  q="[-6,-4,0,6,8]" lim="-6,10,2" dim="280,400" xlabel='eje x' /&gt; <br>
  &lt;tlacuache-cuartil  q="[-1,2,5,6,8],[-2,0,4,6,7],[-6,-4,0,6,8]" lim="-6,10,2" dim="280,400" xlabel='eje x' /&gt;<br>
  
</fieldset></div>`
return
      }
   const xmin=this.lim[0], xmax=this.lim[1], Dx=this.d, DDx=this.dd, minSpace=this.dim[1]*.05, Q=this.Q
   const ancho=this.dim[1]-2*minSpace, alto = 0.8*this.dim[0]-minSpace, xtick=[Math.ceil(xmin/Dx)*Dx],xxtick=[Math.ceil(xmin/DDx)*DDx]
   const L=[ancho/(xmax-xmin)]
   L.push( minSpace-L[0]*xmin )
   
   const Dpx = L[0]*Dx
   while(xtick[xtick.length-1]<=xmax){
        xtick.push(xtick[xtick.length-1]+Dx)    
   }
   let Slabelx = "", temporalx=0
   for(let k=1;(alto+minSpace-Dpx*k)>=minSpace;++k){
    Slabelx += `<line x1="${minSpace}" y1="${alto+minSpace-Dpx*k}" x2="${ancho+minSpace}" y2="${alto+minSpace-Dpx*k}" stroke="gray" stroke-width="1.5" />`
    temporalx=alto+minSpace-Dpx*k
   }
   for(let k=0;k<xtick.length-1;++k){
    Slabelx += `<line x1="${L[0]*xtick[k]+L[1]}" y1="${alto+minSpace}" x2="${L[0]*xtick[k]+L[1]}" y2="${temporalx}" stroke="gray" stroke-width="1.5" />
                <line x1="${L[0]*xtick[k]+L[1]}" y1="${alto+0.5*minSpace}" x2="${L[0]*xtick[k]+L[1]}" y2="${alto+1.5*minSpace}" stroke="black" stroke-width="3" />
                <text font-size="${0.075*alto}" text-anchor="middle" alignment-baseline="hanging"  x="${L[0]*xtick[k]+L[1]}" y="${alto+1.5*minSpace+3}" >${xtick[k]}</text>`
   }
   //
   const DDpx = L[0]*DDx
   while(xxtick[xxtick.length-1]<=xmax){
        xxtick.push(xxtick[xxtick.length-1]+DDx)    
   }
   let Slabelxd = ""
   for(let k=1;(alto+minSpace-DDpx*k)>=minSpace;++k){
    if(alto+minSpace-DDpx*k>temporalx){
      Slabelxd += `<line x1="${minSpace}" y1="${alto+minSpace-DDpx*k}" x2="${ancho+minSpace}" y2="${alto+minSpace-DDpx*k}" stroke="gray" stroke-width=".5" />`
    }
    
   }
   for(let k=0;k<xxtick.length-1;++k){
    Slabelxd += `<line x1="${L[0]*xxtick[k]+L[1]}" y1="${alto+minSpace}" x2="${L[0]*xxtick[k]+L[1]}" y2="${temporalx}" stroke="gray" stroke-width=".5" />`
   }
   //
   let whiskers=``
   if(Q.length!=0){
    let Sw = (alto+minSpace-temporalx)*2/(1+Math.sqrt(5))
    let Se = (alto+minSpace-temporalx)-Sw
  
    const n = Q.length

    Sw /= n
    Se /= (n+1)

    for(let k=0;k<n;++k){
      let q= Q[k]
      whiskers += `<line x1="${L[0]*q[0]+L[1]}" x2="${L[0]*q[0]+L[1]}" y1="${alto+minSpace-(k+1)*(Se+Sw)+Sw}"  y2="${alto+minSpace-(k+1)*(Se+Sw)}" stroke="${this.color}" stroke-width="2" />
                   <rect x="${L[0]*q[1]+L[1]}" height="${Sw}" y="${alto+minSpace-(k+1)*(Se+Sw)}"  width="${L[0]*(q[3]-q[1])}" fill="none" stroke="${this.color}" stroke-width="2" />
                   <line x1="${L[0]*q[0]+L[1]}" x2="${L[0]*q[1]+L[1]}" y1="${alto+minSpace-(k+1)*(Se+Sw)+0.5*Sw}"  y2="${alto+minSpace-(k+1)*(Se+Sw)+0.5*Sw}" stroke="${this.color}" stroke-width="2" />
                   <line x1="${L[0]*q[2]+L[1]}" x2="${L[0]*q[2]+L[1]}" y1="${alto+minSpace-(k+1)*(Se+Sw)+Sw}"  y2="${alto+minSpace-(k+1)*(Se+Sw)}" stroke="${this.color}" stroke-width="3" />
                   <line x1="${L[0]*q[3]+L[1]}" x2="${L[0]*q[4]+L[1]}" y1="${alto+minSpace-(k+1)*(Se+Sw)+0.5*Sw}"  y2="${alto+minSpace-(k+1)*(Se+Sw)+0.5*Sw}" stroke="${this.color}" stroke-width="2" />
                   <line x1="${L[0]*q[4]+L[1]}" x2="${L[0]*q[4]+L[1]}" y1="${alto+minSpace-(k+1)*(Se+Sw)+Sw}"  y2="${alto+minSpace-(k+1)*(Se+Sw)}" stroke="${this.color}" stroke-width="2" /> `
    }
    
   }

   this.innerHTML = `<svg width="${this.dim[1]}" height="${this.dim[0]}" >${Slabelxd} ${Slabelx}
              <line x1="${minSpace}" y1="${alto+minSpace}" x2="${ancho+minSpace}" y2="${alto+minSpace}" stroke="black" stroke-width="3" />
              ${whiskers}
              <text font-size="${0.09*alto}" text-anchor="middle" alignment-baseline="text-top"  x="${0.5*this.dim[1]}" y="${this.dim[0]-0.2*minSpace}" >${this.xlabel}</text>
            </svg><tlacuache-terminado style="display:none;"></tlacuache-terminado>`
   this._terminado = true
    }
  
    disconnectedCallback() {
      // browser calls this method when the element is removed from the document
      // (can be called many times if an element is repeatedly added/removed)
    }
  
    static get observedAttributes() {
      return ['q','lim','dim','xlabel','d','dd','color'];
    }
  
    attributeChangedCallback(name, oldValue, newValue) {
      // called when one of attributes listed above is modified
      switch(name){
        case 'q':
            this.Q = eval(`[${newValue}]`)
            break
        case 'lim':
            this.lim = eval(`[${newValue}]`)
            break
        case 'dim':
            this.dim = eval(`[${newValue}]`)
            break
        case 'd':
            this.d = eval(newValue)
            break
        case 'dd':
          this.dd = eval(newValue)
          break
        case 'color':
          this.color = newValue
          break
      }
    }
  }
customElements.define('tlacuache-cuartil',tlacuache_cuartil)
class tlacuache_distNormal extends HTMLElement
  {
    constructor() {
      super();
      // element created
      this.mean = null
      this.s = 1
      this.xmax = null
      this.xmin = null
      this.grid
      this.xlabel=null
      this.show_s
      this.xtick=[]
      this.dim=[180,400]
      this.type=null

    }
    connectedCallback() {
      if(this.querySelector('tlacuache-terminado') || this._terminado) return;
      if(this.mean==null){
        this.innerHTML=`<div><fieldset>
          <legend>tlacuache-distribucion normal:</legend>
          Sintaxis:<br><br>
          Ejemplo
          
        </fieldset></div>`
        return
      }
      const dim=this.dim
      const minSpace={x:this.dim[1]*.05,y:this.dim[0]*.05}
      const ancho = dim[1]-2*minSpace.x, alto = (dim[0]-5*minSpace.y)
      let areadetrabajo=`<rect x="${minSpace.x}" y="${minSpace.y}" height="${alto}" width="${ancho}" fill="none" stroke="gray" stroke-width="1" />`
      
      let curva =``
      let xv = tlacu.linspace(-2.5,2.5)
      let yv = tlacu.evaluar('-Math.exp(-0.5*x**2)',xv)
      const L = {x:[ancho/5,minSpace.x+ancho/2],y:[alto,minSpace.y+alto]}
      for(let k=0;k<xv.length;++k){
        curva += `${L.x[0]*xv[k]+L.x[1]},${L.y[0]*yv[k]+L.y[1]} `
      }
      let stuffAfter=``, stuffBefore=``

      if(this.xtick.length>0){
        for(let k=0;k<this.xtick.length;++k) stuffAfter += `<line x1="${L.x[0]*((this.xtick[k]-this.mean)/this.s)+L.x[1]}" x2="${L.x[0]*((this.xtick[k]-this.mean)/this.s)+L.x[1]}" y1="${L.y[1]-0.01*ancho}" y2="${L.y[1]+0.01*ancho}"  style="stroke:black;stroke-width:2"/> <text font-size="${0.1*alto}" text-anchor="middle" alignment-baseline="hanging"  x="${L.x[0]*((this.xtick[k]-this.mean)/this.s)+L.x[1]}" y="${L.y[1]+0.02*ancho}" >${this.xtick[k]}</text>`
      }
      if(this.xlabel!=null){
        stuffAfter+=`<text font-size="${0.1*alto}" text-anchor="middle" alignment-baseline="start"  x="${L.x[1]}" y="${this.dim[0]-0.5*minSpace.y}" >${this.xlabel}</text>`
      }

      if(!(this.xmax == null && this.xmin == null)){
        this.xmax = this.xmax == null ? this.mean+2.5*this.s:this.xmax
        this.xmin = this.xmin == null ? this.mean-2.5*this.s:this.xmin
        //console.log(`[ ${this.xmin} , ${this.xmax}]`)

        xv = tlacu.linspace((this.xmin-this.mean)/this.s,(this.xmax-this.mean)/this.s)
        yv = tlacu.evaluar('-Math.exp(-0.5*x**2)',xv)
        let coor = `${L.x[0]*(this.xmin-this.mean)/this.s+L.x[1]},${L.y[1]} `
        for(let k=0;k<xv.length;++k){
          coor += `${L.x[0]*xv[k]+L.x[1]},${L.y[0]*yv[k]+L.y[1]} `
        }
        coor += `${L.x[0]*(this.xmax-this.mean)/this.s+L.x[1]},${L.y[1]} `
        stuffBefore +=`<polyline points="${coor}"  style="fill:RGB(200,200,200);stroke:gray;stroke-width:2" />`
      }
      this.innerHTML = `<svg width="${dim[1]}" height="${dim[0]}" >
      ${stuffBefore}
        <polyline points="${curva}"  style="fill:none;stroke:black;stroke-width:2" />
        <line x1="${minSpace.x}" x2="${minSpace.x+ancho}" y1="${minSpace.y+alto}" y2="${minSpace.y+alto}" stroke="black" stroke-width="2.5"/>
        ${stuffAfter}
        </svg><tlacuache-terminado style="display:none;"></tlacuache-terminado>`
      this._terminado = true
    }
    static get observedAttributes() {
      return ['mean','s','xmax','xmin','dim','xlabel', 'show_s','xtick','type'];
    }
    attributeChangedCallback(name, oldValue, newValue) {
      // called when one of attributes listed above is modified
      switch(name){
        case 'mean':
            this.mean = eval(`${newValue}`)
            break
        case 's':
            this.s = eval(`${newValue}`)
            break
        case 'xmax':
            this.xmax = eval(`${newValue}`)
            break
        case 'xmin':
            this.xmin = eval(`${newValue}`)
            break
        case 'xtick':
            this.xtick = eval(`[${newValue}]`)
            break
        case 'dim':
            this.dim = eval(`[${newValue}]`)
            break
        case 'xlabel':
            this.xlabel = newValue
            break
        case 'show_s':
            this.show_s = newValue
            break
        case 'type':
            this.type = newValue
            break
      }
    }
}
customElements.define('tlacuache-dist-normal', tlacuache_distNormal)
class tlacuache_Milimetrado extends HTMLElement
  {
    constructor() {
      super();
      // element created
      this.size = null
      this.width = null
      this.height = null
      this.cuadricula = [10,20]
      this.rows = null
      this.cols = null
      this.n = 5
      this.color = 'RGB(64, 64, 64)'
      this.stroke = .7
      this.stroke2 = .2
      this.bcolor= 'GhostWhite';
    }

    _parseNumberPair(str) {
      if(!str) return null
      try {
        const trimmed = str.trim()
        if(trimmed.startsWith('[') && trimmed.endsWith(']')) {
          return JSON.parse(trimmed)
        }
        if(trimmed.includes(',')) {
          return trimmed.split(',').map(s => Number(s.trim()))
        }
        return eval(`[${trimmed}]`)
      } catch(e) {
        return null
      }
    }

    connectedCallback() {
      if(this.querySelector('tlacuache-terminado') || this._terminado) return;

      // Resolver cuadricula con cols y rows
      if(this.rows != null && this.cols != null) {
        this.cuadricula = [this.rows, this.cols]
      } else if(this.rows != null) {
        this.cuadricula = [this.rows, this.cuadricula[1]]
      } else if(this.cols != null) {
        this.cuadricula = [this.cuadricula[0], this.cols]
      }

      const rowsCount = this.cuadricula[0]
      const colsCount = this.cuadricula[1]

      // Resolver width y height:
      // Si solo se define uno, el otro se calcula automáticamente para que las celdas sean estrictamente cuadradas:
      if(this.width != null && this.height == null && this.size == null) {
        const step = this.width / colsCount
        this.height = step * rowsCount
        this.size = [this.height, this.width]
      } else if(this.height != null && this.width == null && this.size == null) {
        const step = this.height / rowsCount
        this.width = step * colsCount
        this.size = [this.height, this.width]
      } else if(this.width != null && this.height != null) {
        this.size = [this.height, this.width]
      } else if(this.size != null) {
        if(Array.isArray(this.size) && this.size.length >= 2) {
          this.height = this.size[0]
          this.width = this.size[1]
        }
      }

      if(this.size==null){
        this.innerHTML=`<div>
  <fieldset style="font-family: sans-serif; border: 2px solid #444; padding: 15px; background-color: #f9f9f9; border-radius: 5px;">
    <legend style="font-weight: bold; font-size: 1.2em; padding: 0 5px;">&lt;tlacuache-milimetrado&gt;</legend>

    <p style="margin-top:0">Genera una cuadrícula de papel milimétrico con cuadrículas estrictamente cuadradas. Puedes declarar solo <code>width</code> o solo <code>height</code> y el otro se calcula de forma automática.</p>

    <strong>Atributos Principales:</strong>
    <table border="1" cellpadding="5" style="border-collapse: collapse; width: 100%; background: white; font-size: 0.9em; margin: 5px 0 15px 0;">
      <tr style="background:#eee;">
        <th style="text-align:left">Atributo</th>
        <th style="text-align:left">Descripción y Ejemplo</th>
      </tr>
      <tr>
        <td><b>width / height</b><br>(Alias: <code>size</code>)</td>
        <td>Dimensiones en pixeles. Si declaras solo uno, el otro se calcula automáticamente.<br>Ej: <code>width="600"</code> o <code>height="400"</code></td>
      </tr>
      <tr>
        <td><b>cols / rows</b><br>(Alias: <code>cuadricula</code> / <code>grid</code>)</td>
        <td>Número de divisiones principales horizontales y verticales.<br>Ej: <code>cols="20" rows="10"</code> o <code>grid="10,20"</code></td>
      </tr>
      <tr>
        <td><b>subdivisions</b><br>(Alias: <code>n</code>)</td>
        <td>Cantidad de subdivisiones menores por cada cuadro mayor. Default: <code>5</code>.<br>Ej: <code>subdivisions="5"</code></td>
      </tr>
      <tr>
        <td><b>color</b> / <b>stroke</b></td>
        <td>Color de las líneas del mallado (nombres CSS o Hex). Default: <code>'RGB(64, 64, 64)'</code>.<br>Ej: <code>color="#2563eb"</code> o <code>color="crimson"</code></td>
      </tr>
      <tr>
        <td><b>background</b><br>(Alias: <code>bcolor</code>)</td>
        <td>Color de fondo del papel. Default: <code>'GhostWhite'</code>.<br>Ej: <code>background="#f8fafc"</code></td>
      </tr>
      <tr>
        <td><b>stroke-width</b> / <b>sub-stroke-width</b><br>(Alias: <code>stroke</code> / <code>stroke2</code>)</td>
        <td>Grosor de línea principal (Default: <code>0.7</code>) y secundaria (Default: <code>0.2</code>).<br>Ej: <code>stroke-width="1" sub-stroke-width="0.3"</code></td>
      </tr>
    </table>

    <strong>Ejemplos de Uso:</strong>
    <pre style="background: #333; color: #fff; padding: 10px; border-radius: 4px; overflow-x: auto; font-size: 0.85em;">
&lt;!-- Cálculo automático: solo declaras width y el alto se ajusta a la proporción cuadrada --&gt;
&lt;tlacuache-milimetrado width="600" cols="15" rows="10" subdivisions="5" color="#2563eb"&gt;
&lt;/tlacuache-milimetrado&gt;

&lt;!-- Ambos declarados: la cuadrícula se centra con celdas cuadradas máximas --&gt;
&lt;tlacuache-milimetrado width="800" height="500" cols="20" rows="10"&gt;
&lt;/tlacuache-milimetrado&gt;</pre>
  </fieldset>
</div>`
        return
      }

      // Tamaño de celda cuadrado estricto (máximo posible dentro del área disponible)
      let step = Math.min(this.size[0]/rowsCount, this.size[1]/colsCount)
      const gridW = step * colsCount
      const gridH = step * rowsCount

      // Centrar la cuadrícula dentro del contenedor SVG si sobra espacio (letterbox/pillarbox)
      const offsetX = this.stroke + (this.size[1] - gridW) / 2
      const offsetY = this.stroke + (this.size[0] - gridH) / 2

      let c = ''
      for (let k=0;k<=rowsCount;++k) c += `<line style="stroke-width:${this.stroke};stroke:${this.color}" x1="0" x2="${gridW}" y1="${step*k}" y2="${step*k}"/>`
      for (let k=0;k<=colsCount;++k) c += `<line style="stroke-width:${this.stroke};stroke:${this.color}" y1="0" y2="${gridH}" x1="${step*k}" x2="${step*k}"/>`
      
      const subStep = step / this.n
      const totalSubRows = this.n * rowsCount
      const totalSubCols = this.n * colsCount

      for (let k=0;k<=totalSubRows;++k) c += `<line style="stroke-width:${this.stroke2};stroke:${this.color}" x1="0" x2="${gridW}" y1="${subStep*k}" y2="${subStep*k}"/>`
      for (let k=0;k<=totalSubCols;++k) c += `<line style="stroke-width:${this.stroke2};stroke:${this.color}" y1="0" y2="${gridH}" x1="${subStep*k}" x2="${subStep*k}"/>`
      
      this.innerHTML=`<svg height="${this.size[0]+2*this.stroke}" width="${this.size[1]+2*this.stroke}" style="background-color:${this.bcolor}">
      <g transform="scale(1, 1) translate(${offsetX},${offsetY})">${c}</g>
      </svg><tlacuache-terminado style="display:none;"></tlacuache-terminado>`
      this._terminado = true
    }
  
    static get observedAttributes() {
      return [
        'size', 'width', 'height',
        'cuadricula', 'grid', 'cols', 'rows',
        'n', 'subdivisions',
        'color',
        'stroke', 'stroke-width',
        'stroke2', 'sub-stroke-width',
        'background', 'bcolor'
      ];
    }
  
    attributeChangedCallback(name, oldValue, newValue) {
      switch(name){
        case 'width':
          this.width = Number(newValue)
          if(this.height != null) this.size = [this.height, this.width]
          break
        case 'height':
          this.height = Number(newValue)
          if(this.width != null) this.size = [this.height, this.width]
          break
        case 'size':
          this.size = this._parseNumberPair(newValue) || eval(`[${newValue}]`)
          if(Array.isArray(this.size) && this.size.length >= 2) {
            this.height = this.size[0]
            this.width = this.size[1]
          }
          break
        case 'cols':
          this.cols = Number(newValue)
          if(this.rows != null) this.cuadricula = [this.rows, this.cols]
          break
        case 'rows':
          this.rows = Number(newValue)
          if(this.cols != null) this.cuadricula = [this.rows, this.cols]
          break
        case 'grid':
        case 'cuadricula':
          this.cuadricula = this._parseNumberPair(newValue) || eval(`[${newValue}]`)
          break
        case 'subdivisions':
        case 'n':
          this.n = eval(`${newValue}`)
          break
        case 'stroke-width':
        case 'stroke':
          this.stroke = eval(`${newValue}`)
          break
        case 'sub-stroke-width':
        case 'stroke2':
          this.stroke2 = eval(`${newValue}`)
          break
        case 'color':
          this.color = newValue
          break
        case 'background':
        case 'bcolor':
          this.bcolor = newValue
          break
      }
    }
}
customElements.define('tlacuache-milimetrado', tlacuache_Milimetrado)
  
class tlacuache_renglon extends HTMLElement
  {
    constructor() {
      super();
      // element created
      this.alto = 20
      this.n = null
      this.color = 'RGB(64, 64, 64)'
      this.stroke = .7

    }
    connectedCallback() {
      if(this.querySelector('tlacuache-terminado') || this._terminado) return;
      if(this.n==null){
        this.innerHTML=`<div><fieldset>
        
          <legend>tlacuache-renglon:</legend>
          <b>Sintaxis:</b><br><br>
          <table>
          <tr><td>size:</td></tr>
          <tr><td></td><td>pixeles en y, pixeles en x</td></tr>
          <tr><td>cuadricula:<br>
          <tr><td></td><td>cuadros primarios en <i>x</i> y <i>y</i></td></tr>
          <tr><td>n:<br>
          <tr><td></td><td>número de subdivisiones secundarias</td></tr>
          <tr><td>stroke:<br>
          <tr><td></td><td>grosor línea principal</td></tr>
          <tr><td>stroke2:<br>
          <tr><td></td><td>grosor línea secundaria</td></tr>
          <tr><td>color:<br>
          <tr><td></td><td>color mallado</td></tr>
          </table>
          <br>
          

          <b>Ejemplos:</b><br/><br/>
          &lt;tlacuache-milimetrado size="400,800" /&gt;<br/> Modificar
          &lt;tlacuache-milimetrado size="300,720" cuadricula="5,12"  n="2" color = 'RGB(200, 64, 64)'
  stroke = ".7" stroke2 = ".2"/&gt;
          
        </fieldset></div>`
        return
      }
      let tabla = `<table class="tlacuache-renglon" style="border-collapse:collapse; border-spacing:0px; width:100%; height:${this.alto*this.n}px; border:1px solid ${this.color};">`
      for (let k=0;k<this.n;++k){
        tabla += `<tr><td width="10%"></td><td style="border-bottom:1px solid ${this.color};"></td><td width="10%"></td></tr>`
      }
      tabla += `</table><tlacuache-terminado style="display:none;"></tlacuache-terminado>`
      this.innerHTML=tabla
      this._terminado = true
    }
  
    static get observedAttributes() {
      return ['alto','stroke','n','color'];
    }
  
    attributeChangedCallback(name, oldValue, newValue) {
      // called when one of attributes listed above is modified
      switch(name){
        case 'alto':
            this.alto = eval(`${newValue}`)
            break
        case 'n':
            this.n = eval(`${newValue}`)
            break
        case 'stroke':
            this.stroke = eval(`${newValue}`)
            break
        case 'color':
            this.color = newValue
            break
      }
    }
}
customElements.define('tlacuache-renglon',tlacuache_renglon)
class tlacuache_ejes extends HTMLElement
  {
    constructor() {
      super();
      // element created
      this.size = null
      this.width = null
      this.height = null
      this.xlabel = null
      this.ylabel = null
      this.xlim=[-1,1]
      this.ylim=[-1,1]
      this.xtick=[]
      this.ytick=[]
      this.dx=null
      this.dy=null
      this.ddx=null
      this.ddy=null
      this.grid=true // true, false, 'major', 'both', 'none'
      this.bcolor= 'GhostWhite';
      this.dpx=false
      this.dpy=false
      this.fontsize=10
      this.aspectRatio='auto' // 'auto' o 'equal'
      this._xmin = null
      this._xmax = null
      this._ymin = null
      this._ymax = null
    }

    _parseNumberPair(str) {
      if(!str) return null
      try {
        const trimmed = str.trim()
        if(trimmed.startsWith('[') && trimmed.endsWith(']')) {
          return JSON.parse(trimmed)
        }
        if(trimmed.includes(',')) {
          return trimmed.split(',').map(s => Number(s.trim()))
        }
        return eval(`[${trimmed}]`)
      } catch(e) {
        return null
      }
    }

    connectedCallback() {
      // Verificar si ya fue construido previamente (evita duplicación al copiar/mover en el DOM)
      if(this.querySelector('tlacuache-terminado') || this._terminado) {
        return;
      }

      // Resolver width y height o size
      if(this.width != null && this.height != null) {
        this.size = [this.height, this.width]
      } else if(this.size != null) {
        // Asegurar que this.size tenga [alto, ancho]
        if(Array.isArray(this.size) && this.size.length >= 2) {
          this.height = this.size[0]
          this.width = this.size[1]
        }
      }

      // Resolver xlim / ylim con x-min, x-max, y-min, y-max
      if(this._xmin != null && this._xmax != null) {
        this.xlim = [this._xmin, this._xmax]
      } else if(this._xmin != null) {
        this.xlim = [this._xmin, this.xlim[1]]
      } else if(this._xmax != null) {
        this.xlim = [this.xlim[0], this._xmax]
      }

      if(this._ymin != null && this._ymax != null) {
        this.ylim = [this._ymin, this._ymax]
      } else if(this._ymin != null) {
        this.ylim = [this._ymin, this.ylim[1]]
      } else if(this._ymax != null) {
        this.ylim = [this.ylim[0], this._ymax]
      }

      // Generar ticks si se especificaron dx / dy (o x-step / y-step) y no se fijaron manualmente
      if(this.dx != null && (this.xtick == null || this.xtick.length === 0)) {
        if(typeof tlacu !== 'undefined' && tlacu.graph && tlacu.graph.tick) {
          this.xtick = tlacu.graph.tick(this.xlim[0], this.xlim[1], this.dx)
        }
      }
      if(this.dy != null && (this.ytick == null || this.ytick.length === 0)) {
        if(typeof tlacu !== 'undefined' && tlacu.graph && tlacu.graph.tick) {
          this.ytick = tlacu.graph.tick(this.ylim[0], this.ylim[1], this.dy)
        }
      }

      if(this.size==null){
        this.innerHTML=`<div>
  <fieldset style="font-family: sans-serif; border: 2px solid #444; padding: 15px; background-color: #f9f9f9; border-radius: 5px;">
    <legend style="font-weight: bold; font-size: 1.2em; padding: 0 5px;">&lt;tlacuache-ejes&gt;</legend>

    <p style="margin-top:0">Dibuja un plano cartesiano configurable con ejes, marcas (ticks), etiquetas y rejilla.</p>

    <strong>Atributos Principales:</strong>
    <table border="1" cellpadding="5" style="border-collapse: collapse; width: 100%; background: white; font-size: 0.9em; margin: 5px 0 15px 0;">
      <tr style="background:#eee;">
        <th style="text-align:left">Atributo</th>
        <th style="text-align:left">Descripción y Ejemplo</th>
      </tr>
      <tr>
        <td><b>width / height</b> (o <b>size</b>)</td>
        <td>Dimensiones en pixeles.<br>Ej: <code>width="400" height="300"</code> o <code>size="[300, 400]"</code></td>
      </tr>
      <tr>
        <td><b>x-min, x-max</b> (o <b>xlim</b>)</td>
        <td>Límites del eje X.<br>Ej: <code>x-min="-5" x-max="5"</code> o <code>xlim="[-5, 5]"</code></td>
      </tr>
      <tr>
        <td><b>y-min, y-max</b> (o <b>ylim</b>)</td>
        <td>Límites del eje Y.<br>Ej: <code>y-min="-5" y-max="5"</code> o <code>ylim="[-5, 5]"</code></td>
      </tr>
      <tr>
        <td><b>x-label / y-label</b> (o <b>xlabel / ylabel</b>)</td>
        <td>Etiquetas de texto para los ejes.<br>Ej: <code>x-label="Tiempo (s)"</code></td>
      </tr>
    </table>

    <strong>Configuración de Marcas y Rejilla:</strong>
    <table border="1" cellpadding="5" style="border-collapse: collapse; width: 100%; background: white; font-size: 0.9em; margin: 5px 0 15px 0;">
      <tr>
        <td><b>x-step / y-step</b> (o <b>dx / dy</b>)</td>
        <td>Generación automática de marcas cada <i>n</i> unidades.<br>Ej: <code>x-step="1"</code></td>
      </tr>
      <tr>
        <td><b>x-substep / y-substep</b> (o <b>ddx / ddy</b>)</td>
        <td>Rejilla secundaria / menor (líneas finas).<br>Ej: <code>x-substep="0.5"</code></td>
      </tr>
      <tr>
        <td><b>grid</b></td>
        <td>Modo de rejilla: <code>"major"</code> (principal), <code>"both"</code> (principal y menor), o <code>"none"</code> / <code>false</code>.</td>
      </tr>
      <tr>
        <td><b>aspect-ratio</b></td>
        <td><code>"equal"</code> (escala 1:1 ortogonal) o <code>"auto"</code> (default).</td>
      </tr>
      <tr>
        <td><b>xtick / ytick</b></td>
        <td>Lista manual de marcas.<br>Ej: <code>xtick="[-3.14, 0, 3.14]"</code></td>
      </tr>
      <tr>
        <td><b>dpx / dpy</b></td>
        <td>Precisión decimal de las etiquetas numéricas.<br>Ej: <code>dpx="2"</code></td>
      </tr>
      <tr>
        <td><b>fontsize</b></td>
        <td>Tamaño de la fuente (Default: 10).</td>
      </tr>
    </table>

    <strong>Ejemplos de Uso:</strong>
    <pre style="background: #333; color: #fff; padding: 10px; border-radius: 4px; overflow-x: auto; font-size: 0.85em;">
&lt;!-- Plano estándar moderno --&gt;
&lt;tlacuache-ejes width="400" height="300" x-min="-5" x-max="5" y-min="-5" y-max="5" 
    x-step="1" y-step="1" x-label="x" y-label="f(x)" grid="both" aspect-ratio="equal"&gt;
&lt;/tlacuache-ejes&gt;

&lt;!-- Plano con sintaxis compacta clásica --&gt;
&lt;tlacuache-ejes size="[300,300]" xlim="[-5,5]" ylim="[-5,5]" 
    dx="1" dy="1" xlabel="x" ylabel="f(x)"&gt;
&lt;/tlacuache-ejes&gt;</pre>

  </fieldset>
</div>`
        return
      }
      function coor2px(coor,px){
        const L=[(px[1]-px[0])/(coor[1]-coor[0])]
        L.push(px[0]-L[0]*coor[0])
        return L
      }

      this.setAttribute('xlim',this.xlim)
      this.setAttribute('ylim',this.ylim)


      let Safter=``, Sbefore=``
      //console.log(`medida: ${this.size[0]} x ${this.size[1]}`)
      let dummy1=this.size[0]
      let dummy2=this.size[1]

      
      // Margen reservado para etiquetas y números: aumentamos el margen izquierdo (horizontal)
      // para evitar que los números del eje Y se corten o queden pegados al borde.
      let minSpace=[0.12*dummy1, 0.16*dummy2]
      const sizeFont=[Math.min(...minSpace)/20*this.fontsize,Math.min(...minSpace)*.5/16*this.fontsize]
      let subSVGsize=[sizeFont[1],minSpace[1],(this.size[0]-2)-minSpace[0]-sizeFont[1],(this.size[1]-2)-minSpace[1]-0.05*dummy2]      
      let Origen=[0,0], labels=``

      // Detectar si hay un <tlacuache-histograma> hijo cuyas barras incluyan 0 o números negativos
      let histYAxisRight = false
      const histogramas = this.querySelectorAll('tlacuache-histograma')
      if(histogramas.length > 0 && this.xlim[0] < 0 && this.xlim[1] >= 0){
        for(const h of histogramas){
          const inicioAttr = h.getAttribute('inicio')
          const pasoAttr = h.getAttribute('paso')
          if(inicioAttr !== null && pasoAttr !== null){
            try{
              const mc = eval(inicioAttr)
              const paso = eval(pasoAttr)
              if(typeof mc === 'number' && typeof paso === 'number' && !Number.isNaN(mc) && !Number.isNaN(paso) && (mc - 0.5*paso) < 0){
                histYAxisRight = true
                break
              }
            }catch(e){}
          }
        }
      }

      //console.log(`x lim: ${this.xlim}`) posicion subsvg eje x
      if(histYAxisRight){
        subSVGsize[1]=0.05*dummy2
        subSVGsize[3]=(this.size[1]-2)-minSpace[1]-0.05*dummy2
        Origen[0]=subSVGsize[1]+subSVGsize[3]
      }else if(this.xlim[0]>0){
        subSVGsize[1]=2*minSpace[1]
        subSVGsize[3]=(this.size[1]-2)-2*minSpace[1]
        Origen[0]=minSpace[1]+2
      }else if(this.xlim[1]<0){
        subSVGsize[3]=(this.size[1]-2)-2*minSpace[1]
        Origen[0]=this.size[1]-2
      }else{
        Origen[0]=coor2px(this.xlim,[0,subSVGsize[3]])[1]+minSpace[1]
      }

      //console.log(`y lim: ${this.ylim}`) posicion subsvg eje y
      if(this.ylim[0]>0){
        subSVGsize[2] = (this.size[0]-2)-2*minSpace[0]
        Origen[1]=this.size[0]-minSpace[0]-2
      }else if(this.ylim[1]<0){
        subSVGsize[0] = minSpace[0]
        subSVGsize[2]=(this.size[0]-2)-2*minSpace[0]
        Origen[1]=2
      }else{
        Origen[1]=coor2px(this.ylim,[subSVGsize[2],0])[1]+subSVGsize[0]
      }
      // Ajuste si aspect-ratio="equal": igualar la escala de píxeles por unidad
      if(this.aspectRatio === 'equal') {
        const xSpan = Math.abs(this.xlim[1] - this.xlim[0])
        const ySpan = Math.abs(this.ylim[1] - this.ylim[0])
        const scaleX = subSVGsize[3] / xSpan
        const scaleY = subSVGsize[2] / ySpan
        const targetScale = Math.min(scaleX, scaleY)
        const newW = targetScale * xSpan
        const newH = targetScale * ySpan
        // Centrar el área de dibujo dentro del espacio disponible
        subSVGsize[1] += (subSVGsize[3] - newW) / 2
        subSVGsize[0] += (subSVGsize[2] - newH) / 2
        subSVGsize[3] = newW
        subSVGsize[2] = newH
        // Recalcular el origen con las nuevas dimensiones y offsets
        if(histYAxisRight) {
          Origen[0] = subSVGsize[1] + subSVGsize[3]
        } else if(this.xlim[0] <= 0 && this.xlim[1] >= 0) {
          Origen[0] = coor2px(this.xlim, [0, subSVGsize[3]])[1] + subSVGsize[1]
        }
        if(this.ylim[0] <= 0 && this.ylim[1] >= 0) {
          Origen[1] = coor2px(this.ylim, [subSVGsize[2], 0])[1] + subSVGsize[0]
        }
      }

      //Calculamos las conversiones
      const Lx=coor2px(this.xlim,[0,subSVGsize[3]]), Ly=coor2px(this.ylim,[subSVGsize[2],0])
      this.setAttribute('l_x',Lx)
      this.setAttribute('l_y',Ly)
      //Calculamos los ejes principales
      let ejexP, ejeyP
      if(histYAxisRight){
        ejexP = `${subSVGsize[1]},${Origen[1]} ${Origen[0]},${Origen[1]}`
      }else if(this.xlim[0]>0){
        ejexP = `${minSpace[1]},${Origen[1]}
                 ${7*minSpace[1]/6},${Origen[1]} 
                 ${8*minSpace[1]/6},${Origen[1]-minSpace[1]/6}  
                 ${10*minSpace[1]/6},${Origen[1]+minSpace[1]/6}  
                 ${11*minSpace[1]/6},${Origen[1]}  
                 ${this.size[1]-2},${Origen[1]}`
      }else if(this.xlim[1]<0){
        ejexP = `${minSpace[1]},${Origen[1]}
                 ${this.size[1]-5*minSpace[1]/6},${Origen[1]} 
                 ${this.size[1]-4*minSpace[1]/6},${Origen[1]-minSpace[1]/6}  
                 ${this.size[1]-2*minSpace[1]/6},${Origen[1]+minSpace[1]/6}  
                 ${this.size[1]-minSpace[1]/6},${Origen[1]}  
                 ${this.size[1]-2},${Origen[1]}`
      }else{
        ejexP = `${minSpace[1]},${Origen[1]} ${this.size[1]-2},${Origen[1]}`
      }
      if(this.ylim[0]>0){
        ejeyP = `${Origen[0]},0
                  ${Origen[0]},${subSVGsize[2]+minSpace[0]/6}
                  ${Origen[0]+minSpace[0]/6},${subSVGsize[2]+2*minSpace[0]/6}
                  ${Origen[0]-minSpace[0]/6},${subSVGsize[2]+4*minSpace[0]/6}
                  ${Origen[0]},${subSVGsize[2]+5*minSpace[0]/6}
         ${Origen[0]},${Origen[1]}`
      }else if(this.ylim[1]<0){
        ejeyP = `${Origen[0]},0
                  ${Origen[0]},${minSpace[0]/6}
                  ${Origen[0]+minSpace[0]/6},${2*minSpace[0]/6}
                  ${Origen[0]-minSpace[0]/6},${4*minSpace[0]/6}
                  ${Origen[0]},${5*minSpace[0]/6}
         ${Origen[0]},${subSVGsize[2]+subSVGsize[0]}`
      }else{
        ejeyP = `${Origen[0]},0 ${Origen[0]},${subSVGsize[2]+subSVGsize[0]}`
      }

      // Evaluar estado de grid: 'major', 'both', 'none' o boolean
      const showMajorGrid = (this.grid === true || this.grid === 'major' || this.grid === 'both' || this.grid === 'true')
      const showMinorGrid = (this.grid === 'both')

      //Calculamos las etiquetas y la malla
      //xtick
      for(let k=0;k<this.xtick.length;++k){
        if(showMajorGrid){
          labels += `<line x1="${Lx[0]*this.xtick[k]+Lx[1]+subSVGsize[1]}" x2="${Lx[0]*this.xtick[k]+Lx[1]+subSVGsize[1]}" y1="0" y2="${this.size[0]-minSpace[0]}"   style="fill:none;stroke-width:.5;stroke:dimgray"/>`
        }
        labels +=(!histYAxisRight && Math.abs(this.xtick[k])<1e-15)?'': `<text x="${Lx[0]*this.xtick[k]+Lx[1]+subSVGsize[1]}" y="${Origen[1]+0.15*minSpace[0]}" text-anchor="middle" alignment-baseline="hanging" font-size="${sizeFont[1]}">${(this.dpx==false)?this.xtick[k]:this.xtick[k].toPrecision(this.dpx)}</text>
        <line x1="${Lx[0]*this.xtick[k]+Lx[1]+subSVGsize[1]}" x2="${Lx[0]*this.xtick[k]+Lx[1]+subSVGsize[1]}" y1="${Origen[1]+0.15*minSpace[0]}" y2="${Origen[1]-0.15*minSpace[0]}"   style="fill:none;stroke-width:1.5;stroke:black"/>`
      } 
      //ytick
      const yGridX1 = histYAxisRight ? subSVGsize[1] : minSpace[1]
      const yGridX2 = histYAxisRight ? Origen[0] : this.size[1]
      const yTextX = histYAxisRight ? (Origen[0]+0.15*minSpace[1]) : (Origen[0]-0.15*minSpace[1])
      const yTextAnchor = histYAxisRight ? 'start' : 'end'
      for(let k=0;k<this.ytick.length;++k){
        if(showMajorGrid){
          labels += `<line x1="${yGridX1}" x2="${yGridX2}" y1="${Ly[0]*this.ytick[k]+Ly[1]+subSVGsize[0]}" y2="${Ly[0]*this.ytick[k]+Ly[1]+subSVGsize[0]}"   style="fill:none;stroke-width:.5;stroke:dimgray"/>`
        }
        labels +=(Math.abs(this.ytick[k])<1e-15)?'': `<text x="${yTextX}" y="${Ly[0]*this.ytick[k]+Ly[1]+subSVGsize[0]}" text-anchor="${yTextAnchor}" alignment-baseline="middle" font-size="${sizeFont[1]}">${(this.dpy==false)?this.ytick[k]:this.ytick[k].toPrecision(this.dpy)}</text>
        <line x1="${Origen[0]-0.15*minSpace[0]}" x2="${Origen[0]+0.15*minSpace[0]}" y1="${Ly[0]*this.ytick[k]+Ly[1]+subSVGsize[0]}" y2="${Ly[0]*this.ytick[k]+Ly[1]+subSVGsize[0]}"   style="fill:none;stroke-width:1.5;stroke:black"/>`
      }
      //---Inicio Malla secundaria
      if(this.ddx!=null){
        for(let k=0;k<this.ddx.length;++k){
          if(showMinorGrid || this.grid === true || this.grid === 'both' || this.grid === 'true'){
            labels += `<line x1="${Lx[0]*this.ddx[k]+Lx[1]+subSVGsize[1]}" x2="${Lx[0]*this.ddx[k]+Lx[1]+subSVGsize[1]}" y1="0" y2="${this.size[0]-minSpace[0]}" style="fill:none;stroke-width:.2;stroke:dimgray"/>`
          }
        } 
      }
      if(this.ddy!=null){
        for(let k=0;k<this.ddy.length;++k){
          if(showMinorGrid || this.grid === true || this.grid === 'both' || this.grid === 'true'){
            labels += `<line x1="${yGridX1}" x2="${yGridX2}" y1="${Ly[0]*this.ddy[k]+Ly[1]+subSVGsize[0]}" y2="${Ly[0]*this.ddy[k]+Ly[1]+subSVGsize[0]}"   style="fill:none;stroke-width:.2;stroke:dimgray"/>`
          }
        } 
      }
      //---fin Malla secundaria
      //Inicio Temporal
      Safter +=`<!--rect x="0" y="0" height="${this.size[0]-minSpace[0]}" width="${minSpace[1]}" style="fill:none;stroke-width:3;stroke:yellow" /-->
                <!--rect y="${this.size[0]-minSpace[0]}" x="${minSpace[1]}" height="${minSpace[0]}" width="${this.size[1]-minSpace[1]}" style="fill:none;stroke-width:3;stroke:orange" /-->
                
                <!--rect y="${subSVGsize[0]}" x="${subSVGsize[1]}" height="${subSVGsize[2]}" width="${subSVGsize[3]}" style="fill:none;stroke-width:3;stroke:purple" /-->
                ${labels}
                <polyline points="${ejexP}" style="fill:none;stroke-width:1.5;stroke:black"/>
                <polyline points="${ejeyP}" style="fill:none;stroke-width:1.5;stroke:black"/>
                `
      //Fin temporal
      if(this.xlabel != null){
        const xLabelPos = histYAxisRight ? (subSVGsize[1]+subSVGsize[3]/2) : (this.size[1]/2+minSpace[1])
        Safter += `<text x="${xLabelPos}" y="${this.size[0]-sizeFont[0]*.3}" text-anchor="middle" font-size="${sizeFont[0]}">${this.xlabel}</text>`
      }
      // Siempre incluimos el contenedor <svg> hijo para que componentes como <tlacuache-plot> se puedan acoplar
      Safter += `<svg y="${subSVGsize[0]}" x="${subSVGsize[1]}" height="${subSVGsize[2]}" width="${subSVGsize[3]}"></svg>`

      if(this.ylabel != null){
        if(histYAxisRight){
          Safter += `<g transform="matrix(0 -1 1 0 ${this.size[1]*1.02 - sizeFont[0]*0.3} ${subSVGsize[0]+subSVGsize[2]/2})"><text x="0" y="0" text-anchor="middle" alignment-baseline="alphabetic" font-size="${sizeFont[0]}">${this.ylabel}</text></g>`
        }else{
          Safter += `<g transform="matrix(0 -1 1 0 0 ${this.size[0]/2-minSpace[0]})"><text x="0" y="0" text-anchor="middle" alignment-baseline="hanging" font-size="${sizeFont[0]}">${this.ylabel}</text></g>`
        }
      }
      
      this.innerHTML += `<svg width="${this.size[1]*1.02}" height="${this.size[0]}" style="background-color: ${this.bcolor}" xmlns="http://www.w3.org/2000/svg">${Sbefore} ${Safter}</svg><tlacuache-terminado style="display:none;"></tlacuache-terminado>`
      this._terminado = true
    }
  
    static get observedAttributes() {
      return [
        'size', 'width', 'height',
        'xlabel', 'x-label', 'ylabel', 'y-label',
        'xlim', 'x-min', 'x-max',
        'ylim', 'y-min', 'y-max',
        'lineWidth', 'lineWidth2', 'color',
        'dx', 'x-step', 'xtick',
        'dy', 'y-step', 'ytick',
        'dpx', 'dpy',
        'ddx', 'x-substep', 'ddy', 'y-substep',
        'grid', 'aspect-ratio',
        'fontsize'
      ];
    }
  
    attributeChangedCallback(name, oldValue, newValue) {
      switch(name){
        case 'fontsize':
          this.fontsize = eval(`${newValue}`)
          break
        case 'width':
          this.width = Number(newValue)
          if(this.height != null) this.size = [this.height, this.width]
          break
        case 'height':
          this.height = Number(newValue)
          if(this.width != null) this.size = [this.height, this.width]
          break
        case 'size':
          this.size = this._parseNumberPair(newValue) || eval(`[${newValue}]`)
          if(Array.isArray(this.size) && this.size.length >= 2) {
            this.height = this.size[0]
            this.width = this.size[1]
          }
          break
        case 'xlabel':
        case 'x-label':
          this.xlabel = newValue
          break
        case 'ylabel':
        case 'y-label':
          this.ylabel = newValue
          break
        case 'xlim':
          this.xlim = this._parseNumberPair(newValue) || eval(`[${newValue}]`)
          break
        case 'x-min':
          this._xmin = Number(newValue)
          this.xlim = [this._xmin, this.xlim[1]]
          break
        case 'x-max':
          this._xmax = Number(newValue)
          this.xlim = [this.xlim[0], this._xmax]
          break
        case 'ylim':
          this.ylim = this._parseNumberPair(newValue) || eval(`[${newValue}]`)
          break
        case 'y-min':
          this._ymin = Number(newValue)
          this.ylim = [this._ymin, this.ylim[1]]
          break
        case 'y-max':
          this._ymax = Number(newValue)
          this.ylim = [this.ylim[0], this._ymax]
          break
        case 'lineWidth':
          this.xlineWidth = eval(`${newValue}`)
          break
        case 'lineWidth2':
          this.lineWidth2 = eval(`${newValue}`)
          break
        case 'color':
          this.color = newValue
          break
        case 'x-substep':
        case 'ddx':
          this.ddx = (typeof tlacu !== 'undefined' && tlacu.graph && tlacu.graph.tick) ? tlacu.graph.tick(this.xlim[0],this.xlim[1],eval(newValue)) : null
          break
        case 'y-substep':
        case 'ddy':
          this.ddy = (typeof tlacu !== 'undefined' && tlacu.graph && tlacu.graph.tick) ? tlacu.graph.tick(this.ylim[0],this.ylim[1],eval(newValue)) : null
          break
        case 'x-step':
        case 'dx':
          this.dx = eval(newValue)
          if(typeof tlacu !== 'undefined' && tlacu.graph && tlacu.graph.tick) {
            this.xtick = tlacu.graph.tick(this.xlim[0],this.xlim[1],this.dx)
          }
          break
        case 'xtick':
          this.xtick = this._parseNumberPair(newValue) || eval(`[${newValue}]`)
          break
        case 'y-step':
        case 'dy':
          this.dy = eval(newValue)
          if(typeof tlacu !== 'undefined' && tlacu.graph && tlacu.graph.tick) {
            this.ytick = tlacu.graph.tick(this.ylim[0],this.ylim[1],this.dy)
          }
          break
        case 'ytick':
          this.ytick = this._parseNumberPair(newValue) || eval(`[${newValue}]`)
          break
        case 'dpx':
          this.dpx = newValue
          break
        case 'dpy':
          this.dpy = newValue
          break
        case 'grid':
          if(newValue === 'false' || newValue === 'none') {
            this.grid = 'none'
          } else if(newValue === 'true' || newValue === 'major' || newValue === '') {
            this.grid = 'major'
          } else if(newValue === 'both') {
            this.grid = 'both'
          } else {
            this.grid = newValue
          }
          break
        case 'aspect-ratio':
          this.aspectRatio = newValue // 'equal' | 'auto'
          break
      }
    }
}
customElements.define('tlacuache-ejes',tlacuache_ejes)

class tlacuache_histograma extends HTMLElement {
  constructor() {
    super();
    this.mc=null
    this.paso=null
    this.f=null
    this.color='LightCyan'
    this.linecolor='DimGray'
    this.lineWidth=1
  }
  connectedCallback(){
    if(this.querySelector('tlacuache-terminado') || this._terminado) return;
    function barra(mc,step,h,lcolor,color,lw){
      const x = [mc-0.5*step,mc+0.5*step,mc+0.5*step,mc-0.5*step,mc-0.5*step]
      const y = [0,0,h,h,0]
      let P=''
      const Lx = eval(`[${padre.getAttribute('l_x')}]`)
      const Ly = eval(`[${padre.getAttribute('l_y')}]`)
      
        for (let k=0;k<x.length;++k){
          P += `${Lx[0]*x[k]+Lx[1]},${Ly[0]*y[k]+Ly[1]} `
          
        }
        return `<polyline points="${P}" style="fill:${color};stroke:${lcolor};stroke-width:${lw}"/>`
      
    }
    if(this.mc==null || this.paso==null || this.f==null){
      this.innerHTML=`<div>
  <fieldset style="font-family: sans-serif; border: 2px solid #444; padding: 15px; background-color: #f9f9f9; border-radius: 5px;">
    <legend style="font-weight: bold; font-size: 1.2em; padding: 0 5px;">&lt;tlacuache-histograma&gt;</legend>

    <p style="margin-top:0">Dibuja un histograma de frecuencias (barras verticales) dentro de un contenedor cartesiano (como <code>&lt;tlacuache-ejes&gt;</code>).</p>

    <strong>Atributos Principales:</strong>
    <table border="1" cellpadding="5" style="border-collapse: collapse; width: 100%; background: white; font-size: 0.9em; margin: 5px 0 15px 0;">
      <tr style="background:#eee;">
        <th style="text-align:left">Atributo</th>
        <th style="text-align:left">Descripción y Ejemplo</th>
      </tr>
      <tr>
        <td><b>inicio</b></td>
        <td>(Requerido) Marca de clase o posición inicial en X de la primera barra.<br>Ej: <code>inicio="10"</code></td>
      </tr>
      <tr>
        <td><b>paso</b></td>
        <td>(Requerido) Ancho de cada barra / intervalo.<br>Ej: <code>paso="5"</code></td>
      </tr>
      <tr>
        <td><b>frecuencias</b></td>
        <td>(Requerido) Lista de frecuencias o alturas de cada barra.<br>Ej: <code>frecuencias="5, 12, 8, 3"</code></td>
      </tr>
    </table>

    <strong>Estilos de las Barras:</strong>
    <table border="1" cellpadding="5" style="border-collapse: collapse; width: 100%; background: white; font-size: 0.9em; margin: 5px 0 15px 0;">
      <tr>
        <td><b>fill</b></td>
        <td>Color de relleno de las barras. Default: <code>'LightCyan'</code>.<br>Ej: <code>fill="skyblue"</code></td>
      </tr>
      <tr>
        <td><b>stroke</b></td>
        <td>Color de línea del borde de las barras. Default: <code>'DimGray'</code>.<br>Ej: <code>stroke="navy"</code></td>
      </tr>
      <tr>
        <td><b>lineWidth</b></td>
        <td>Grosor de la línea del borde. Default: <code>1</code>.<br>Ej: <code>lineWidth="2"</code></td>
      </tr>
    </table>

    <strong>Ejemplo de Uso:</strong>
    <pre style="background: #333; color: #fff; padding: 10px; border-radius: 4px; overflow-x: auto; font-size: 0.85em;">
&lt;tlacuache-ejes size="[300,400]" xlim="[5,30]" ylim="[0,15]" dx="5" dy="2"&gt;
    &lt;tlacuache-histograma 
        inicio="10" 
        paso="5" 
        frecuencias="5, 12, 8, 3" 
        fill="LightSteelBlue" 
        stroke="MidnightBlue" 
        lineWidth="1.5"&gt;
    &lt;/tlacuache-histograma&gt;
&lt;/tlacuache-ejes&gt;
</pre>

  </fieldset>
</div>`
      return
    }
    const padre = this.parentElement;
    const svg = padre.getElementsByTagName('svg')[0].getElementsByTagName('svg')[0];
    const escala=Math.min(svg.getAttribute('width')*0.1,svg.getAttribute('height')*0.012)
    let contenido = ''
    console.log(this.mc)
    console.log(this.paso)
    console.log(this.f)
    for(let k=0; k<this.f.length;++k){
      contenido += barra(this.mc+k*this.paso,this.paso,this.f[k],this.linecolor,this.color,this.lineWidth)
    }
    svg.innerHTML +=contenido
    this.appendChild(document.createElement('tlacuache-terminado'))
    this._terminado = true
  }
  static get observedAttributes() {
    return ['inicio','paso','frecuencias','fill','stroke','lineWidth'];
  }
  attributeChangedCallback(name, oldValue, newValue) {
    switch(name){
      case 'inicio':
        this.mc = eval(newValue)
        break
      case 'paso':
        this.paso = eval(newValue)
        break;
      case 'frecuencias'://Falta probar
        this.f = eval(`[${newValue}]`)
        break
      case 'fill':
        this.color = newValue
        break
      case 'stroke'://Falta probar
        this.linecolor = newValue
        break
      case 'lineWidth':
        this.lineWidth = eval(newValue)
        break          
    }
  }
}
customElements.define('tlacuache-histograma',tlacuache_histograma)
class tlacuache_plot extends HTMLElement {
  constructor() {
    super();
    this.x=null
    this.y=null
    this.f=null
    this.color='black'
    this.mark='o'
    this.n=100
    this.size=1
    this.lineWidth=1
    this.points=null
    this.strokeStyle='solid'
    this.pointStyle=null
    this.fill=null
  }

  _parseMathExpression(expr) {
    if(!expr) return expr
    let s = expr.trim()
    // Reemplazar potencias: base^exp -> ((base)**(exp)) o x^2 -> (x**2)
    s = s.replace(/([a-zA-Z0-9_\.]+|\([^\)]+\))\s*\^\s*([a-zA-Z0-9_\.]+|\([^\)]+\))/g, 'Math.pow($1,$2)')
    // Math functions
    const funcs = ['sin', 'cos', 'tan', 'asin', 'acos', 'atan', 'exp', 'log', 'sqrt', 'abs', 'round', 'floor', 'ceil']
    funcs.forEach(fn => {
      const reg = new RegExp(`(?<!Math\\.)\\b${fn}\\s*\\(`, 'g')
      s = s.replace(reg, `Math.${fn}(`)
    })
    // Constantes matemáticas (pi, e)
    s = s.replace(/(?<!Math\.)\bpi\b/gi, 'Math.PI')
    s = s.replace(/(?<!Math\.)\bE\b/g, 'Math.E')
    // Multiplicación implícita: ej. 2x -> 2*x, 3Math.sin -> 3*Math.sin
    s = s.replace(/(\d)([a-zA-Z\(])/g, '$1*$2')
    return s
  }

  _parsePoints(str) {
    if(!str) return null
    const pts = []
    const trimmed = str.trim()
    // Formato 'x1,y1; x2,y2; ...' o 'x1,y1 x2,y2'
    if(trimmed.includes(';')) {
      const pairs = trimmed.split(';')
      for(let p of pairs) {
        p = p.trim()
        if(!p) continue
        const [px, py] = p.split(',').map(n => Number(n.trim()))
        if(!isNaN(px) && !isNaN(py)) pts.push([px, py])
      }
    } else if(trimmed.includes(' ') && trimmed.includes(',')) {
      const pairs = trimmed.split(/\s+/)
      for(let p of pairs) {
        const [px, py] = p.split(',').map(n => Number(n.trim()))
        if(!isNaN(px) && !isNaN(py)) pts.push([px, py])
      }
    } else {
      try {
        const parsed = eval(`[${trimmed}]`)
        if(Array.isArray(parsed) && parsed.length > 0 && Array.isArray(parsed[0])) {
          return parsed
        }
      } catch(e) {}
    }
    return pts.length > 0 ? pts : null
  }

  connectedCallback(){
    if(this.querySelector('tlacuache-terminado') || this._terminado) return;
    // Si no tiene función 'f'/'fn', ni pares de puntos 'points', ni 'x' e 'y', mostramos la ayuda interactiva
    if(this.f == null && this.points == null && (this.x == null || this.y == null)) {
      this.innerHTML = `<div>
  <fieldset style="font-family: sans-serif; border: 2px solid #444; padding: 15px; background-color: #f9f9f9; border-radius: 5px;">
    <legend style="font-weight: bold; font-size: 1.2em; padding: 0 5px;">&lt;tlacuache-plot&gt;</legend>

    <p style="margin-top:0">Dibuja curvas de funciones matemáticas o diagramas de dispersión de puntos dentro de un contenedor cartesiano <code>&lt;tlacuache-ejes&gt;</code>.</p>

    <strong>Atributos Principales:</strong>
    <table border="1" cellpadding="5" style="border-collapse: collapse; width: 100%; background: white; font-size: 0.9em; margin: 5px 0 15px 0;">
      <tr style="background:#eee;">
        <th style="text-align:left">Atributo</th>
        <th style="text-align:left">Descripción y Ejemplo</th>
      </tr>
      <tr>
        <td><b>fn / f</b></td>
        <td>Expresión matemática de la función.<br>Soporta notación JS y matemática estándar con potencias <code>^</code> y funciones como <code>sin, cos, sqrt</code>.<br>Ej: <code>fn="2*x^2 - 1"</code> o <code>f="3*sin(x)"</code></td>
      </tr>
      <tr>
        <td><b>points</b></td>
        <td>Coordenadas de dispersión de puntos en pares <code>x,y</code> separados por punto y coma.<br>Ej: <code>points="-1,-1; 0,0; 1,1"</code></td>
      </tr>
      <tr>
        <td><b>x / y</b> (Clásico)</td>
        <td>Listas de coordenadas separadas por coma.<br>Ej: <code>x="-1, 0, 1" y="-1, 0, 1"</code></td>
      </tr>
      <tr>
        <td><b>color</b></td>
        <td>Color de la línea o puntos (nombres CSS o Hex). Default: <code>'black'</code>.<br>Ej: <code>color="crimson"</code> o <code>color="#2563eb"</code></td>
      </tr>
    </table>

    <strong>Estilos de Línea, Marcadores y Área:</strong>
    <table border="1" cellpadding="5" style="border-collapse: collapse; width: 100%; background: white; font-size: 0.9em; margin: 5px 0 15px 0;">
      <tr>
        <td><b>stroke-width / width</b></td>
        <td>Grosor de la línea del gráfico. Default: <code>1</code>. (Alias anterior: <code>lineWidth</code>)</td>
      </tr>
      <tr>
        <td><b>stroke-style</b></td>
        <td>Estilo de trazo de la curva: <code>"solid"</code>, <code>"dashed"</code> (discontinua) o <code>"dotted"</code> (punteada). (Alias anterior: <code>mark="--"</code>)</td>
      </tr>
      <tr>
        <td><b>point-style</b></td>
        <td>Estilo de puntos: <code>"circle"</code> (hueco), <code>"dot"</code> (relleno), <code>"cross"</code> (+) o <code>"x"</code>. (Alias anterior: <code>mark="o"</code> o <code>mark="."</code>)</td>
      </tr>
      <tr>
        <td><b>fill</b></td>
        <td>Sombrea el área bajo la curva hasta el eje horizontal: <code>fill="under"</code>.</td>
      </tr>
      <tr>
        <td><b>n</b></td>
        <td>Número de muestras calculadas para trazar la función continua. Default: <code>100</code>.</td>
      </tr>
    </table>

    <strong>Ejemplos de Uso:</strong>
    <pre style="background: #333; color: #fff; padding: 10px; border-radius: 4px; overflow-x: auto; font-size: 0.85em;">
&lt;tlacuache-ejes width="400" height="300" x-min="-2" x-max="2" y-min="-1" y-max="3"&gt;
  &lt;!-- Graficar una función con relleno bajo la curva --&gt;
  &lt;tlacuache-plot fn="x^2" color="teal" fill="under" stroke-width="2"&gt;&lt;/tlacuache-plot&gt;

  &lt;!-- Graficar puntos de dispersión --&gt;
  &lt;tlacuache-plot points="-1,1; 0,0; 1,1" point-style="circle" color="red" size="3"&gt;&lt;/tlacuache-plot&gt;
&lt;/tlacuache-ejes&gt;</pre>
  </fieldset>
</div>`
      return
    }

    function coor2P(xs,ys,mark,size,color,lw,pStyle){
      let x = [], y = []
      if(Array.isArray(xs) && Array.isArray(ys)) {
        x = xs
        y = ys
      } else {
        x = eval(`[${xs}]`)
        y = eval(`[${ys}]`)
      }
      let P=''
      const Lx = eval(`[${padre.getAttribute('l_x')}]`)
      const Ly = eval(`[${padre.getAttribute('l_y')}]`)

      const effectiveMark = pStyle || mark
      if(effectiveMark == 'o' || effectiveMark == 'circle'){
        for (let k=0;k<x.length;++k){
          P += `<circle r="${size}" cx="${Lx[0]*x[k]+Lx[1]}" cy="${Ly[0]*y[k]+Ly[1]}" fill="none" stroke="${color}" stroke-width="${lw}"/>`
        }
      }else if(effectiveMark == '.' || effectiveMark == 'dot'){
        for (let k=0;k<x.length;++k){
          P += `<circle r="${0.8*size}" cx="${Lx[0]*x[k]+Lx[1]}" cy="${Ly[0]*y[k]+Ly[1]}" fill="${color}"/>`
        }
      }else if(effectiveMark == 'cross' || effectiveMark == '+'){
        const s = size * 0.9
        for (let k=0;k<x.length;++k){
          const cx = Lx[0]*x[k]+Lx[1]
          const cy = Ly[0]*y[k]+Ly[1]
          P += `<line x1="${cx-s}" y1="${cy}" x2="${cx+s}" y2="${cy}" stroke="${color}" stroke-width="${lw}"/>`
          P += `<line x1="${cx}" y1="${cy-s}" x2="${cx}" y2="${cy+s}" stroke="${color}" stroke-width="${lw}"/>`
        }
      }else if(effectiveMark == 'x'){
        const s = size * 0.7
        for (let k=0;k<x.length;++k){
          const cx = Lx[0]*x[k]+Lx[1]
          const cy = Ly[0]*y[k]+Ly[1]
          P += `<line x1="${cx-s}" y1="${cy-s}" x2="${cx+s}" y2="${cy+s}" stroke="${color}" stroke-width="${lw}"/>`
          P += `<line x1="${cx-s}" y1="${cy+s}" x2="${cx+s}" y2="${cy-s}" stroke="${color}" stroke-width="${lw}"/>`
        }
      }else if(effectiveMark == '-' || effectiveMark == 'line'){
        for (let k=0;k<x.length;++k){
          P += `${Lx[0]*x[k]+Lx[1]},${Ly[0]*y[k]+Ly[1]} `
        }
        return `<polyline points="${P}" style="fill:none;stroke:${color};stroke-width:${0.8*size}"/>`
      }

      return P
    }

    function coor2f(f,n,color,lw,mark='',sStyle='solid',fillMode=null){
      const xl = eval(`[${padre.getAttribute('xlim')}]`)
      const x = tlacu.linspace(xl[0],xl[1],n)
      const y = tlacu.evaluar(f,x)
      const Lx = eval(`[${padre.getAttribute('l_x')}]`)
      const Ly = eval(`[${padre.getAttribute('l_y')}]`)
      let puntos=''
      for(let k=0; k<x.length; ++k){
        puntos += `${Lx[0]*x[k]+Lx[1]},${Ly[0]*y[k]+Ly[1]} `
      }

      // Estilo de trazo (stroke-style / mark)
      let dashAttr = ''
      if(sStyle === 'dashed' || mark === '--') {
        dashAttr = 'stroke-dasharray="5, 5"'
      } else if(sStyle === 'dotted' || mark === ':') {
        dashAttr = 'stroke-dasharray="2, 3"'
      }

      let res = ''
      // Sombreado de área (fill="under" o "between")
      if(fillMode === 'under' || fillMode === 'between' || fillMode === true) {
        const y0_px = Ly[0]*0 + Ly[1] // Proyección del eje Y = 0
        const firstX_px = Lx[0]*x[0] + Lx[1]
        const lastX_px = Lx[0]*x[x.length-1] + Lx[1]
        const fillPolygon = `${firstX_px},${y0_px} ${puntos} ${lastX_px},${y0_px}`
        res += `<polygon points="${fillPolygon}" fill="${color}" fill-opacity="0.25" stroke="none"/>`
      }

      res += `<polyline points="${puntos}" style="fill:none;stroke:${color};stroke-width:${lw}" ${dashAttr} test/>`
      return res
    }

    const padre = this.parentElement;
    const svgList = padre.getElementsByTagName('svg');
    const svg = (svgList.length > 1) ? svgList[1] : svgList[0];
    const escala=Math.min(svg.getAttribute('width')*0.1,svg.getAttribute('height')*0.012)
    
    let contenido = ''
    if(this.points != null && this.points.length > 0) {
      const xs = this.points.map(p => p[0])
      const ys = this.points.map(p => p[1])
      contenido += coor2P(xs, ys, this.mark, this.size*escala, this.color, this.lineWidth*escala*0.5, this.pointStyle)
    } else if(this.x != null && this.y != null){
      console.log(`color:${this.color}: uno`)
      contenido += coor2P(this.x,this.y,this.mark,this.size*escala,this.color,this.lineWidth*escala*0.5, this.pointStyle)
    }else if(this.f != null){
      console.log(`color:${this.color}: dos`)
      const parsedFn = this._parseMathExpression(this.f)
      contenido += coor2f(parsedFn,this.n,this.color,this.lineWidth*escala*0.5,this.mark,this.strokeStyle,this.fill)
    }
    svg.innerHTML +=contenido
    this.appendChild(document.createElement('tlacuache-terminado'))
    this._terminado = true
  }

  static get observedAttributes() {
    return [
      'f', 'fn',
      'x', 'y', 'points',
      'color', 'n',
      'mark', 'stroke-style', 'point-style',
      'lineWidth', 'stroke-width', 'width',
      'size', 'fill'
    ]
  }

  attributeChangedCallback(name, oldValue, newValue) {
    switch(name){
      case 'fn':
      case 'f':
        this.f = newValue
        break
      case 'stroke-width':
      case 'width':
      case 'lineWidth':
        this.lineWidth = eval(newValue)
        break
      case 'size':
        this.size = eval(newValue)
        break
      case 'color':
        this.color = newValue
        break
      case 'y':
        this.y = eval(`[${newValue}]`)
        break
      case 'x':
        this.x = eval(`[${newValue}]`)
        break
      case 'points':
        this.points = this._parsePoints(newValue)
        break
      case 'stroke-style':
        this.strokeStyle = newValue
        break
      case 'point-style':
        this.pointStyle = newValue
        break
      case 'fill':
        this.fill = (newValue === '' || newValue === 'true') ? 'under' : newValue
        break
      case 'mark':
        this.mark = newValue
        if(newValue === '--') this.strokeStyle = 'dashed'
        if(newValue === ':') this.strokeStyle = 'dotted'
        break
    }
  }
}
customElements.define('tlacuache-plot',tlacuache_plot)
class tlacuache_venn extends HTMLElement {
  constructor() {
    super();
    // element created
    this.S1 = null
    this.S2 = null
    this.S3 = null
    this.S4 = null
    this.S5 = null
    this.S6 = null
    this.S7 = null
    this.S8 = null
    this.width = null
    this.n=2
    this.sets=["A","B","C"]
  }
  connectedCallback() {
    if(this.querySelector('tlacuache-terminado') || this._terminado) return;
    if(this.width==null){
      this.innerHTML=`<div>
  <fieldset style="font-family: sans-serif; border: 2px solid #444; padding: 15px; background-color: #f9f9f9; border-radius: 5px;">
    <legend style="font-weight: bold; font-size: 1.2em; padding: 0 5px;">&lt;tlacuache-venn&gt;</legend>

    <p style="margin-top:0">Dibuja diagramas de Venn configurables de 2 o 3 conjuntos, con soporte para texto y LaTeX.</p>

    <strong>Atributos Principales:</strong>
    <table border="1" cellpadding="5" style="border-collapse: collapse; width: 100%; background: white; font-size: 0.9em; margin: 5px 0 15px 0;">
      <tr style="background:#eee;">
        <th style="text-align:left">Atributo</th>
        <th style="text-align:left">Descripción y Ejemplo</th>
      </tr>
      <tr>
        <td><b>ancho</b></td>
        <td>(Requerido) Ancho en pixeles.<br>Ej: <code>ancho="400"</code></td>
      </tr>
      <tr>
        <td><b>n</b></td>
        <td>Número de conjuntos (2 o 3). Default: <code>2</code>.<br>Ej: <code>n="3"</code></td>
      </tr>
      <tr>
        <td><b>conjuntos</b></td>
        <td>Nombres de los conjuntos principales.<br>Ej: <code>conjuntos="'A','B','C'"</code></td>
      </tr>
    </table>

    <strong>Contenido de Regiones (s1 a s8):</strong>
    <p style="font-size: 0.9em; margin-bottom: 5px;">Puedes usar texto regular o LaTeX encerrado entre <code>$$</code>. Ej: <code>s2="$$\\frac{1}{2}$$"</code></p>
    <table border="1" cellpadding="5" style="border-collapse: collapse; width: 100%; background: white; font-size: 0.9em; margin: 5px 0 15px 0;">
      <tr style="background:#eee;">
        <th style="text-align:left">Región</th>
        <th style="text-align:left">Para 2 conjuntos (n="2")</th>
        <th style="text-align:left">Para 3 conjuntos (n="3")</th>
      </tr>
      <tr>
        <td><b>s1</b></td>
        <td>Universo (exterior)</td>
        <td>Universo (exterior)</td>
      </tr>
      <tr>
        <td><b>s2</b></td>
        <td>A solamente (A \\ B)</td>
        <td>A solamente (A \\ (B U C))</td>
      </tr>
      <tr>
        <td><b>s3</b></td>
        <td>Intersección (A ∩ B)</td>
        <td>A ∩ B solamente (sin C)</td>
      </tr>
      <tr>
        <td><b>s4</b></td>
        <td>B solamente (B \\ A)</td>
        <td>B solamente (B \\ (A U C))</td>
      </tr>
      <tr>
        <td><b>s5</b></td>
        <td>-</td>
        <td>A ∩ C solamente (sin B)</td>
      </tr>
      <tr>
        <td><b>s6</b></td>
        <td>-</td>
        <td>Intersección triple (A ∩ B ∩ C)</td>
      </tr>
      <tr>
        <td><b>s7</b></td>
        <td>-</td>
        <td>B ∩ C solamente (sin A)</td>
      </tr>
      <tr>
        <td><b>s8</b></td>
        <td>-</td>
        <td>C solamente (C \\ (A U B))</td>
      </tr>
    </table>

    <strong>Ejemplos de Uso:</strong>
    <pre style="background: #333; color: #fff; padding: 10px; border-radius: 4px; overflow-x: auto; font-size: 0.85em;">
&lt;!-- Diagrama de Venn de 2 conjuntos --&gt;
&lt;tlacuache-venn ancho="300" conjuntos="'A','B'" s1="Universo" s2="Solo A" s3="A e B" s4="Solo B"&gt;&lt;/tlacuache-venn&gt;

&lt;!-- Diagrama de Venn de 3 conjuntos con LaTeX --&gt;
&lt;tlacuache-venn ancho="400" n="3" conjuntos="'A','B','C'" s6="$$A \\cap B \\cap C$$" s1="$$U$$"&gt;&lt;/tlacuache-venn&gt;
</pre>

  </fieldset>
</div>`
      return
    }
    
    const ancho = this.width
    let S = ``
    if(this.n==2){
      const alto = ancho/1.618
      S+=`<svg "http://www.w3.org/2000/svg" height="${alto}" width="${ancho}">
      <text font-size="${ancho*0.09}" text-anchor="end" x="${0.35*ancho-0.5*alto/(1.2*1.41)}" y="${alto/2-0.5*alto/(1.2*1.41)}" >${this.sets[0]}</text>
        <text font-size="${ancho*0.09}" text-anchor="start" x="${0.65*ancho+0.5*alto/(1.2*1.41)}" y="${alto/2-0.5*alto/(1.2*1.41)}" >${this.sets[1]}</text>
      <rect  width="${ancho-2}" height="${alto-2}" x="1" y="1" fill="none" stroke="black" stroke-width="2" />
        <circle cx="${0.35*ancho}" cy="${alto/2}" r="${0.5*alto/1.2}" fill="none" stroke="black" stroke-width="2" />
        <circle cx="${0.65*ancho}" cy="${alto/2}" r="${0.5*alto/1.2}" fill="none" stroke="black" stroke-width="2" />
        <text font-size="${ancho*0.09}" x="3" y="3" alignment-baseline="hanging">U</text>`
        
        if(typeof this.S1 === 'string'){
            if(!this.S1.includes("$$")) S += `<text font-size="${ancho*0.09}" text-anchor="end" x="${ancho-4}" y="${alto-4}">${this.S1}</text>`
            else if(this.S1.includes("$$")) S +=`<foreignObject x="${ancho*.85}" y="${alto-ancho*.2-4}" width="${ancho*.15}" height="${ancho*.20}" >    <div xmlns="http://www.w3.org/1999/xhtml" style="font-family:Times; font-size:${this.S1.includes('\\frac')?ancho*0.045:ancho*0.09};text-align: rigth;width: fit-content;">${this.S1}</div></foreignObject>`
        }
        if(typeof this.S2 === 'string'){
          if(!this.S2.includes("$$")) S += `<text font-size="${ancho*0.09}" text-anchor="end" x="${0.35*ancho}" y="${alto/2}">${this.S2}</text>`
          else if(this.S2.includes("$$")) S +=`<foreignObject x="${ancho*.2}" y="${alto/2-ancho*.1}" width="${ancho*.15}" height="${ancho*.20}" >    <div xmlns="http://www.w3.org/1999/xhtml" style="font-family:Times; font-size:${this.S2.includes('\\frac')?ancho*0.045:ancho*0.09};text-align: rigth;width: fit-content;">${this.S2}</div></foreignObject>`
        }
        if(typeof this.S3 === 'string'){
          if(!this.S3.includes("$$")) S += `<text font-size="${ancho*0.09}" text-anchor="middle" x="${ancho/2}" y="${alto/2}">${this.S3}</text>`
          else if(this.S3.includes("$$")) S +=`<foreignObject x="${ancho*(0.5-.15/2)}" y="${alto/2-ancho*.1}" width="${ancho*.15}" height="${alto/2-ancho*.1}" >    <div xmlns="http://www.w3.org/1999/xhtml" style="font-family:Times; font-size:${this.S3.includes('\\frac')?ancho*0.045:ancho*0.09};text-align: rigth;width: fit-content;">${this.S3}</div></foreignObject>`
        }
        if(typeof this.S4 === 'string'){
          if(!this.S4.includes("$$")) S += `<text font-size="${ancho*0.09}" text-anchor="start" x="${ancho*.65}" y="${alto/2}">${this.S4}</text>`
          else if(this.S4.includes("$$")) S +=`<foreignObject x="${ancho*.61}" y="${alto/2-ancho*.1}" width="${ancho*.15}" height="${ancho*.20}" >    <div xmlns="http://www.w3.org/1999/xhtml" style="font-family:Times; font-size:${this.S4.includes('\\frac')?ancho*0.045:ancho*0.09};text-align: rigth;width: fit-content;">${this.S4}</div></foreignObject>`
        }
    }else if(this.n==3){
      const alto = this.width
      const alfa=0.19, radio = 0.28*alto
      S+=`<svg "http://www.w3.org/2000/svg" height="${alto}" width="${ancho}">
      <text font-size="${ancho*0.09}" text-anchor="end" x="${0.5*alfa*ancho}" y="${alto/2-0.5*alto/(1.2*1.41)}" >${this.sets[0]}</text>
        <text font-size="${ancho*0.09}" text-anchor="start" x="${this.width-0.5*alfa*ancho}" y="${alto/2-0.5*alto/(1.2*1.41)}" >${this.sets[1]}</text>
        <text font-size="${ancho*0.09}" text-anchor="start" x="${this.width-1.5*alfa*ancho}" y="${alto*.98}" >${this.sets[2]}</text>
      <rect  width="${ancho-2}" height="${alto-2}" x="1" y="1" fill="none" stroke="black" stroke-width="2" />
        <circle cx="${ancho/2+alfa*ancho*Math.sin(0*2*Math.PI)}" cy="${ancho/2+alfa*ancho*Math.cos(0*2*Math.PI)}" r="${radio}" fill="none" stroke="black" stroke-width="2" />
        <circle cx="${ancho/2+alfa*ancho*Math.sin(1*2*Math.PI/3)}" cy="${ancho/2+alfa*ancho*Math.cos(1*2*Math.PI/3)}" r="${radio}" fill="none" stroke="black" stroke-width="2" />
        <circle cx="${ancho/2+alfa*ancho*Math.sin(2*2*Math.PI/3)}" cy="${ancho/2+alfa*ancho*Math.cos(2*2*Math.PI/3)}" r="${radio}" fill="none" stroke="black" stroke-width="2" />
        <!--circle cx="${0.65*ancho}" cy="${alto/2}" r="${0.5*alto/1.968}" fill="none" stroke="black" stroke-width="2" /-->
        <text font-size="${ancho*0.09}" x="3" y="3" alignment-baseline="hanging">U</text>`
        
        if(typeof this.S1 === 'string'){
            if(!this.S1.includes("$$")) S += `<text font-size="${ancho*0.09}" text-anchor="end" x="${ancho-4}" y="${alto-4}">${this.S1}</text>`
            else if(this.S1.includes("$$")) S +=`<foreignObject x="${ancho*.85}" y="${alto-ancho*.2-4}" width="${ancho*.15}" height="${ancho*.20}" >    <div xmlns="http://www.w3.org/1999/xhtml" style="font-family:Times; font-size:${this.S1.includes('\\frac')?ancho*0.045:ancho*0.09};text-align: rigth;width: fit-content;">${this.S1}</div></foreignObject>`
        }
        if(typeof this.S2 === 'string'){
          if(!this.S2.includes("$$")) S += `<text font-size="${ancho*0.09}" text-anchor="end" x="${0.35*ancho}" y="${alto*.4}">${this.S2}</text>`
          else if(this.S2.includes("$$")) S +=`<foreignObject x="${ancho*.2}" y="${alto*.22}" width="${ancho*.15}" height="${ancho*.20}" >    <div xmlns="http://www.w3.org/1999/xhtml" style="font-family:Times; font-size:${this.S2.includes('\\frac')?ancho*0.045:ancho*0.09};text-align: rigth;width: fit-content;">${this.S2}</div></foreignObject>`
        }
        if(typeof this.S3 === 'string'){
          if(!this.S3.includes("$$")) S += `<text font-size="${ancho*0.09}" text-anchor="middle" x="${ancho/2}" y="${alto*.4}">${this.S3}</text>`
          else if(this.S3.includes("$$")) S +=`<foreignObject x="${ancho*(0.5-.15/2)}" y="${alto*.22}" width="${ancho*.15}" height="${ancho*.2}" >    <div xmlns="http://www.w3.org/1999/xhtml" style="font-family:Times; font-size:${this.S3.includes('\\frac')?ancho*0.045:ancho*0.09};text-align: rigth;width: fit-content;">${this.S3}</div></foreignObject>`
        }
        if(typeof this.S4 === 'string'){
          if(!this.S4.includes("$$")) S += `<text font-size="${ancho*0.09}" text-anchor="start" x="${ancho*.65}" y="${alto*.4}">${this.S4}</text>`
          else if(this.S4.includes("$$")) S +=`<foreignObject x="${ancho*.61}" y="${alto*.22}" width="${ancho*.15}" height="${ancho*.20}" >    <div xmlns="http://www.w3.org/1999/xhtml" style="font-family:Times; font-size:${this.S4.includes('\\frac')?ancho*0.045:ancho*0.09};text-align: rigth;width: fit-content;">${this.S4}</div></foreignObject>`
        }
        if(typeof this.S5 === 'string'){
          if(!this.S5.includes("$$")) S += `<text font-size="${ancho*0.09}" text-anchor="end" x="${ancho*.42}" y="${alto*.6}">${this.S5}</text>`
          else if(this.S5.includes("$$")) S +=`<foreignObject x="${ancho*.27}" y="${ancho*.48}" width="${ancho*.15}" height="${ancho*.20}" >    <div xmlns="http://www.w3.org/1999/xhtml" style="font-family:Times; font-size:${this.S5.includes('\\frac')?ancho*0.045:ancho*0.09};text-align: rigth;width: fit-content;">${this.S5}</div></foreignObject>`
      }
      if(typeof this.S6 === 'string'){
        if(!this.S6.includes("$$")) S += `<text font-size="${ancho*0.09}" alignment-baseline="middle" text-anchor="middle" x="${ancho*.5}" y="${alto*.5}">${this.S6}</text>`
        else if(this.S6.includes("$$")) S +=`<foreignObject x="${ancho*(.5-.15/2)}" y="${alto*.42}" width="${ancho*.15}" height="${ancho*.20}" >    <div xmlns="http://www.w3.org/1999/xhtml" style="font-family:Times; font-size:${this.S6.includes('\\frac')?ancho*0.045:ancho*0.09};text-align: rigth;width: fit-content;">${this.S6}</div></foreignObject>`
      }
      if(typeof this.S7 === 'string'){
        if(!this.S7.includes("$$")) S += `<text font-size="${ancho*0.09}" text-anchor="start" x="${ancho*.58}" y="${alto*.6}">${this.S7}</text>`
        else if(this.S7.includes("$$")) S +=`<foreignObject x="${ancho*(0.575)}" y="${alto*.48}" width="${ancho*.15}" height="${ancho*.2}" >    <div xmlns="http://www.w3.org/1999/xhtml" style="font-family:Times; font-size:${this.S7.includes('\\frac')?ancho*0.045:ancho*0.09};text-align: rigth;width: fit-content;">${this.S7}</div></foreignObject>`
      }
      if(typeof this.S8 === 'string'){
        if(!this.S8.includes("$$")) S += `<text font-size="${ancho*0.09}" text-anchor="middle" x="${ancho*.5}" y="${alto*.8}">${this.S8}</text>`
        else if(this.S8.includes("$$")) S +=`<foreignObject x="${ancho*(0.5-.15/2)}" y="${alto*.7}" width="${ancho*.15}" height="${ancho*.20}" >    <div xmlns="http://www.w3.org/1999/xhtml" style="font-family:Times; font-size:${this.S8.includes('\\frac')?ancho*0.045:ancho*0.09};text-align: rigth;width: fit-content;">${this.S8}</div></foreignObject>`
      }
    }
    this.innerHTML = S + `</svg><tlacuache-terminado style="display:none;"></tlacuache-terminado>`
    this._terminado = true
  }

  disconnectedCallback() {
    // browser calls this method when the element is removed from the document
    // (can be called many times if an element is repeatedly added/removed)
  }

  static get observedAttributes() {
    return ['s1','s2','s3','s4','s5','s6','s7','s8','ancho','n','conjuntos'];
  }

  attributeChangedCallback(name, oldValue, newValue) {
    // called when one of attributes listed above is modified
    switch(name){
      case 's1':
          this.S1 = newValue
          break
      case 's2':
          this.S2 = newValue
          break
      case 's3':
          this.S3 = newValue
          break
      case 's4':
          this.S4 = newValue
          break
      case 's5':
          this.S5 = newValue
          break
      case 's6':
          this.S6 = newValue
          break
      case 's7':
          this.S7 = newValue
          break
      case 's8':
          this.S8 = newValue
          break
      case 'ancho':
          this.width = eval(newValue)
          break
      case 'n':
        this.n = eval(newValue)
        break
      case 'conjuntos':
        //Hay que hacerlo bien ... luego hay que volver aquí
          this.sets = eval(`[${newValue}]`)
          break
    }
  }
}
customElements.define('tlacuache-venn',tlacuache_venn)

class tlacuache_poligonoFA extends HTMLElement {
  constructor() {
    super();
    this.x=null
    this.y=null
    this.f=null
    this.color='black'
    this.mark='o'
    this.n=100
    this.lineWidth=1
  }
  connectedCallback(){
    if(this.querySelector('tlacuache-terminado') || this._terminado) return;
    function coor2P(xs,ys,size,color,lw,n=100){
      let x = eval(`[${xs}]`)
      let y = eval(`[${ys}]`)
      let P=''
      const Lx = eval(`[${padre.getAttribute('l_x')}]`)
      const Ly = eval(`[${padre.getAttribute('l_y')}]`)
      //
      for (let k=0;k<x.length;++k){
        x[k]=(Lx[0]*x[k]+Lx[1])
        y[k]=(Ly[0]*y[k]+Ly[1])
      }
      //
      let f = tlacu.interpolate_mono(x,y)
      
      const D=(x[x.length-1]-x[0])/n
      
      for (let k=0; k <= n; ++k) {
        P += `${x[0]+k*D},${f(x[0]+k*D)} `
        
      }
      P = `<polyline points="${P}" fill="none" stroke="${color}" stroke-width="${lw}" />`
      return P
      
    }

    //Esta pendiente este elemento
    const padre = this.parentElement;
    const svg = padre.getElementsByTagName('svg')[0].getElementsByTagName('svg')[0];
    const escala=Math.min(svg.getAttribute('width')*0.1,svg.getAttribute('height')*0.012)
    
    let contenido = coor2P(this.x,this.y,escala,this.color,this.lineWidth*escala*0.5)
    
    svg.innerHTML +=contenido
    this.appendChild(document.createElement('tlacuache-terminado'))
    this._terminado = true
  }
  static get observedAttributes() {
    return ['x','y','color','n','lineWidth']
  }
  attributeChangedCallback(name, oldValue, newValue) {
    switch(name){
      case 'lineWidth':
            this.lineWidth = eval(newValue)
      case 'size':
            this.size = eval(newValue)
      case 'color':
          this.color = newValue
          break
      case 'y'://Falta probar
          this.y = eval(`[${newValue}]`)
            break
      case 'x'://Falta probar
          this.x = eval(`[${newValue}]`)
            break
          
    }
  }
}
customElements.define('tlacuache-poli_fa',tlacuache_poligonoFA)
export class tlacuache_tabla extends HTMLElement
  {
    constructor() {
      super();
      // element created
      this.alig=''
      this.nombre=''
      this.col1=[]
      this.col2=[]
      this.col3=[]
      this.col4=[]
      this.row1=[]
      this.row2=[]
      this.row3=[]
      this.row4=[]
      this.estilo='ieee'

    }
    connectedCallback() {
      const n = this.nombre.length
      let output = `<table class="tlacuache_tabla_${this.estilo}" >`

      if(this.estilo=='ieee'){
        output += '<tr>'
        
        for(let col=0;col<n;++col){
          output += `<th>${this.nombre[col]}</th>`
        }
        output += '</tr>'
        const maxrow = Math.max(this.col1.length,this.col2.length,this.col3.length,this.col4.length)
        for(let row=0;row<maxrow;++row){
          output += '<tr>'
          for(let col=0;col<n;++col) output += `<td>${this[`col${col+1}`][row]!=undefined?this[`col${col+1}`][row]:''}</td>`
          output += '</tr>'
        }
      }else if(this.estilo=='dato'){
        console.log(`row1: ${this.row1}`)
        for(let row=0;row<n;++row){
          output += `<tr><th>${this.nombre[row]}</th>`
          let ncolumnas = eval(`this.row${row+1}.length`)
          for(let col=0;col<ncolumnas;++col){
            output += `<td>${this[`row${row+1}`][col]}</td>`
          }
        }
        output += '</tr>'
      }

      this.innerHTML = output
    }
  
    static get observedAttributes() {
      return ['align','nombre','col1','col2','col3','col4','row1','row2','row3','row4','estilo'];
    }
  
    attributeChangedCallback(name, oldValue, newValue) {
      // called when one of attributes listed above is modified
      switch(name){
        case 'align':
            this.align = newValue
            break
        case 'nombre':
            this.nombre = tlacu.custom.string2array(newValue)
            break
        case 'col1':
            this.col1 = tlacu.custom.string2array(newValue)
            break
        case 'col2':
          this.col2 = tlacu.custom.string2array(newValue)
          break
        case 'col3':
          this.col3 = tlacu.custom.string2array(newValue)
          break
        case 'col4':
          this.col4 = tlacu.custom.string2array(newValue)
          break
        case 'row1':
            this.row1 = tlacu.custom.string2array(newValue)
            break
        case 'row2':
          this.row2 = tlacu.custom.string2array(newValue)
          break
        case 'row3':
          this.row3 = tlacu.custom.string2array(newValue)
          break
        case 'row4':
          this.row4 = tlacu.custom.string2array(newValue)
          break
        case 'estilo':
          this.estilo = newValue
          break
      }
    }
  }


  
class tlacuache_arbol extends HTMLElement {
  constructor() {
    super();
    this.width = 500;
    this.height = 300;
    this.size = null;
    this.data = null;
    this.fontSize = 16;
    this.color = 'black';
    this.ramaColor = null;
    this.nodoColor = null;
    this.hojaColor = null;
    this.strokeWidth = 1.5;
    this.bcolor = 'GhostWhite';
  }

  _parseNumberPair(str) {
    if (!str) return null;
    try {
      const trimmed = str.trim();
      if (trimmed.startsWith('[') && trimmed.endsWith(']')) {
        return JSON.parse(trimmed);
      }
      if (trimmed.includes(',')) {
        return trimmed.split(',').map(s => Number(s.trim()));
      }
      return eval(`[${trimmed}]`);
    } catch (e) {
      return null;
    }
  }

  _parseFraction(text) {
    if (typeof text !== 'string') return null;
    const trimmed = text.trim();
    // Soporta \frac{a}{b}
    const latexMatch = trimmed.match(/^\\frac\{([^}]+)\}\{([^}]+)\}$/);
    if (latexMatch) {
      return { num: latexMatch[1].trim(), den: latexMatch[2].trim() };
    }
    // Soporta a/b simple
    const slashMatch = trimmed.match(/^([^\s/]+)\s*\/\s*([^\s/]+)$/);
    if (slashMatch) {
      return { num: slashMatch[1].trim(), den: slashMatch[2].trim() };
    }
    return null;
  }

  _escapeXml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  connectedCallback() {
    if (this.querySelector('tlacuache-terminado') || this._terminado) return;

    if (this.size != null && Array.isArray(this.size) && this.size.length >= 2) {
      this.height = this.size[0];
      this.width = this.size[1];
    }

    if (this.data == null) {
      this.innerHTML = `<div>
  <fieldset style="font-family: sans-serif; border: 2px solid #444; padding: 15px; background-color: #f9f9f9; border-radius: 5px;">
    <legend style="font-weight: bold; font-size: 1.2em; padding: 0 5px;">&lt;tlacuache-arbol&gt;</legend>
    <p style="margin-top:0">Dibuja un diagrama de árbol horizontal (de izquierda a derecha) a partir de una estructura JSON.</p>
    <strong>Atributos Principales:</strong>
    <table border="1" cellpadding="5" style="border-collapse: collapse; width: 100%; background: white; font-size: 0.9em; margin: 5px 0 15px 0;">
      <tr style="background:#eee;">
        <th style="text-align:left">Atributo</th>
        <th style="text-align:left">Descripción y Ejemplo</th>
      </tr>
      <tr>
        <td><b>data</b></td>
        <td>(Requerido) Árbol en formato JSON. Cada nodo acepta <code>label</code>, <code>rama</code>, <code>color</code>, <code>ramaColor</code>, <code>lineColor</code>, <code>fontSize</code>, <code>fontWeight</code> y <code>children</code>.</td>
      </tr>
      <tr>
        <td><b>width / height</b> (o <b>size</b>)</td>
        <td>Dimensiones en pixeles. Default: <code>width="500" height="300"</code>.</td>
      </tr>
      <tr>
        <td><b>color / rama-color / nodo-color / hoja-color</b></td>
        <td>Colores globales para líneas, texto de ramas, nodos internos y hojas.</td>
      </tr>
      <tr>
        <td><b>font-size / stroke-width / background</b></td>
        <td>Tamaño de texto (Default: <code>16</code>), grosor de rama (Default: <code>1.5</code>) y color de fondo (Default: <code>GhostWhite</code>).</td>
      </tr>
    </table>
    <strong>Ejemplo de Uso:</strong>
    <pre style="background: #333; color: #fff; padding: 10px; border-radius: 4px; overflow-x: auto; font-size: 0.85em;">
&lt;tlacuache-arbol width="500" height="260" data='{
  "label": "",
  "children": [
    {
      "rama": "0.6", "label": "A",
      "children": [
        { "rama": "0.5", "label": "B" },
        { "rama": "0.5", "label": "B&#39;" }
      ]
    },
    {
      "rama": "0.4", "label": "A&#39;",
      "children": [
        { "rama": "0.3", "label": "B" },
        { "rama": "0.7", "label": "B&#39;" }
      ]
    }
  ]
}'&gt;&lt;/tlacuache-arbol&gt;</pre>
  </fieldset>
</div>`;
      return;
    }

    // Construir árbol interno con métricas
    let maxDepth = 0;
    let leafCount = 0;

    const buildNode = (raw, depth) => {
      if (depth > maxDepth) maxDepth = depth;
      const childrenRaw = Array.isArray(raw.children) ? raw.children : [];
      const isLeaf = childrenRaw.length === 0;
      const node = {
        label: raw.label != null ? String(raw.label) : '',
        rama: raw.rama != null ? String(raw.rama) : '',
        color: raw.color || null,
        ramaColor: raw.ramaColor || null,
        lineColor: raw.lineColor || null,
        fontSize: raw.fontSize != null ? Number(raw.fontSize) : this.fontSize,
        fontWeight: raw.fontWeight || 'normal',
        depth,
        isLeaf,
        children: [],
        x: 0,
        y: 0
      };
      if (isLeaf) {
        leafCount++;
      } else {
        node.children = childrenRaw.map(c => buildNode(c, depth + 1));
      }
      return node;
    };

    const root = buildNode(this.data, 0);

    // Calcular márgenes y coordenadas
    const padY = Math.max(28, this.fontSize * 1.8);
    const padLeft = root.label ? Math.max(36, root.label.length * this.fontSize * 0.6 + 16) : 20;
    const padRight = Math.max(50, this.fontSize * 3.5);
    const stepX = maxDepth > 0 ? (this.width - padLeft - padRight) / maxDepth : 0;
    const stepY = leafCount > 1 ? (this.height - 2 * padY) / (leafCount - 1) : 0;

    let leafIndex = 0;
    const assignCoords = (node) => {
      node.x = padLeft + node.depth * stepX;
      if (node.isLeaf) {
        node.y = leafCount === 1 ? this.height / 2 : padY + leafIndex * stepY;
        leafIndex++;
      } else {
        node.children.forEach(assignCoords);
        const firstY = node.children[0].y;
        const lastY = node.children[node.children.length - 1].y;
        node.y = (firstY + lastY) / 2;
      }
    };
    assignCoords(root);

    const bgFill = (this.bcolor && this.bcolor !== 'none' && this.bcolor !== 'transparent') ? this.bcolor : 'white';
    let linesSvg = '';
    let branchLabelsSvg = '';
    let nodesSvg = '';

    const estimateHalfWidth = (text, fSize) => {
      if (!text) return 0;
      return Math.max(fSize * 0.45, text.length * fSize * 0.34);
    };

    const renderTree = (node) => {
      // Dibujar nodo actual
      if (node.label) {
        const defaultColor = node.isLeaf ? (this.hojaColor || this.color) : (this.nodoColor || this.color);
        const textColor = node.color || defaultColor;
        const anchor = node.isLeaf ? 'start' : 'middle';
        nodesSvg += `<text x="${node.x}" y="${node.y}" text-anchor="${anchor}" dominant-baseline="central" font-size="${node.fontSize}" font-weight="${node.fontWeight}" fill="${textColor}" font-family="sans-serif">${this._escapeXml(node.label)}</text>`;
      }

      // Dibujar ramas hacia los hijos
      const parentOffset = node.label ? estimateHalfWidth(node.label, node.fontSize) + 6 : 0;

      for (const child of node.children) {
        const childOffset = child.label
          ? (child.isLeaf ? 6 : estimateHalfWidth(child.label, child.fontSize) + 6)
          : 0;

        const x1 = node.x + parentOffset;
        const y1 = node.y;
        const x2 = child.x - childOffset;
        const y2 = child.y;

        const lineColor = child.lineColor || this.color;
        linesSvg += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${lineColor}" stroke-width="${this.strokeWidth}" />`;

        // Texto de la rama con middle-anchor
        if (child.rama) {
          const mx = (x1 + x2) / 2;
          const my = (y1 + y2) / 2;
          const rColor = child.ramaColor || this.ramaColor || this.color;
          const rSize = Math.max(11, child.fontSize * 0.85);
          const frac = this._parseFraction(child.rama);

          if (frac) {
            const fSize = Math.max(10, rSize * 0.85);
            const maxChars = Math.max(frac.num.length, frac.den.length);
            const barHalf = Math.max(8, maxChars * fSize * 0.36 + 3);
            const boxW = barHalf * 2 + 6;
            const boxH = fSize * 2.3 + 4;
            branchLabelsSvg += `<rect x="${mx - boxW / 2}" y="${my - boxH / 2}" width="${boxW}" height="${boxH}" rx="3" fill="${bgFill}" />`;
            branchLabelsSvg += `<text x="${mx}" y="${my - 2.5}" text-anchor="middle" dominant-baseline="auto" font-size="${fSize}" fill="${rColor}" font-family="sans-serif">${this._escapeXml(frac.num)}</text>`;
            branchLabelsSvg += `<line x1="${mx - barHalf}" y1="${my}" x2="${mx + barHalf}" y2="${my}" stroke="${rColor}" stroke-width="1" />`;
            branchLabelsSvg += `<text x="${mx}" y="${my + 3}" text-anchor="middle" dominant-baseline="hanging" font-size="${fSize}" fill="${rColor}" font-family="sans-serif">${this._escapeXml(frac.den)}</text>`;
          } else {
            const boxW = Math.max(20, child.rama.length * rSize * 0.62 + 8);
            const boxH = rSize * 1.25;
            branchLabelsSvg += `<rect x="${mx - boxW / 2}" y="${my - boxH / 2}" width="${boxW}" height="${boxH}" rx="3" fill="${bgFill}" />`;
            branchLabelsSvg += `<text x="${mx}" y="${my}" text-anchor="middle" dominant-baseline="central" font-size="${rSize}" fill="${rColor}" font-family="sans-serif">${this._escapeXml(child.rama)}</text>`;
          }
        }

        renderTree(child);
      }
    };

    renderTree(root);

    this.innerHTML = `<svg width="${this.width}" height="${this.height}" style="background-color: ${this.bcolor}" xmlns="http://www.w3.org/2000/svg">
      ${linesSvg}
      ${branchLabelsSvg}
      ${nodesSvg}
    </svg><tlacuache-terminado style="display:none;"></tlacuache-terminado>`;
    this._terminado = true;
  }

  static get observedAttributes() {
    return [
      'width', 'height', 'size', 'data',
      'font-size', 'color', 'rama-color', 'nodo-color', 'hoja-color',
      'stroke-width', 'background', 'bcolor'
    ];
  }

  attributeChangedCallback(name, oldValue, newValue) {
    switch (name) {
      case 'width':
        this.width = Number(newValue);
        break;
      case 'height':
        this.height = Number(newValue);
        break;
      case 'size':
        this.size = this._parseNumberPair(newValue);
        if (Array.isArray(this.size) && this.size.length >= 2) {
          this.height = this.size[0];
          this.width = this.size[1];
        }
        break;
      case 'data':
        try {
          this.data = JSON.parse(newValue);
        } catch (e) {
          console.error('Error al parsear JSON en <tlacuache-arbol>:', e);
          this.data = null;
        }
        break;
      case 'font-size':
        this.fontSize = Number(newValue);
        break;
      case 'color':
        this.color = newValue;
        break;
      case 'rama-color':
        this.ramaColor = newValue;
        break;
      case 'nodo-color':
        this.nodoColor = newValue;
        break;
      case 'hoja-color':
        this.hojaColor = newValue;
        break;
      case 'stroke-width':
        this.strokeWidth = Number(newValue);
        break;
      case 'background':
      case 'bcolor':
        this.bcolor = newValue;
        break;
    }
  }
}
customElements.define('tlacuache-arbol', tlacuache_arbol);


function processMath(element) {
  if (window.MathJax) {
    MathJax.typesetPromise([element]).catch((err) => {
      console.error('Error al procesar MathJax:', err);
    });
  } else {
    console.warn('MathJax no está cargado aún');
  }
}
