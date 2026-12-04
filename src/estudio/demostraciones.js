// Demostraciones de la teoría, una por teorema. Sirven dos veces: en la teoría del módulo se leen completas
// y en #/demostraciones se arman como rompecabezas.
// pasos: en orden; un paso que es un array agrupa bloques que pueden ir en cualquier orden entre sí.
// trampas: [bloque falso, por qué está mal]. finales: [id del final, ítem] donde la tomaron.
const r = String.raw;

export const DEMOSTRACIONES = [
  {
    id: 'distancia-punto-plano', modulo: 'm00', titulo: 'Distancia de un punto a un plano',
    hipotesis: r`Plano $\pi: Ax+By+Cz+D=0$ con normal $\vec n=(A,B,C)\neq\vec0$, y un punto $P_1(x_1,y_1,z_1)$.`,
    tesis: r`$d(P_1,\pi)=\frac{|Ax_1+By_1+Cz_1+D|}{\sqrt{A^2+B^2+C^2}}$`,
    pasos: [
      [
        r`Se toma un punto cualquiera $P_0(x_0,y_0,z_0)$ del plano, así que $Ax_0+By_0+Cz_0+D=0$.`,
        r`La distancia es el módulo de la proyección de $\vec{P_0P_1}$ sobre la normal: $d=\frac{|\vec{P_0P_1}\cdot\vec n|}{|\vec n|}$.`,
      ],
      r`$\vec{P_0P_1}\cdot\vec n=A(x_1-x_0)+B(y_1-y_0)+C(z_1-z_0)=Ax_1+By_1+Cz_1-(Ax_0+By_0+Cz_0)$.`,
      r`Como $P_0$ está en el plano, $Ax_0+By_0+Cz_0=-D$, y con $|\vec n|=\sqrt{A^2+B^2+C^2}$ queda la tesis.`,
    ],
    trampas: [
      [r`La distancia es $|\vec{P_0P_1}|$.`, r`Esa es la distancia entre dos puntos; depende de qué $P_0$ se elija. Al plano se mide en la dirección de la normal.`],
      [r`$d=\frac{|\vec{P_0P_1}\times\vec n|}{|\vec n|}$.`, r`Con el producto vectorial se calcula la distancia de un punto a una **recta** de dirección $\vec n$, no a un plano.`],
    ],
  },
  {
    id: 'continuidad-suma', modulo: 'm03', titulo: 'La suma de funciones continuas es continua', finales: [['2024-12-06','1a']],
    hipotesis: r`$f$ y $g$ son continuas en $P_0$.`,
    tesis: r`$f+g$ es continua en $P_0$.`,
    pasos: [
      r`Existen $f(P_0)$ y $g(P_0)$, así que existe $(f+g)(P_0)=f(P_0)+g(P_0)$.`,
      r`Por la continuidad de cada una: $\lim_{P\to P_0}f(P)=f(P_0)$ y $\lim_{P\to P_0}g(P)=g(P_0)$.`,
      r`Por la propiedad del límite de una suma, $\lim_{P\to P_0}(f+g)(P)=f(P_0)+g(P_0)$: el límite existe.`,
      r`Ese límite es igual a $(f+g)(P_0)$. Se cumplen las tres condiciones: $f+g$ es continua en $P_0$.`,
    ],
    trampas: [
      [r`Se prueba el límite por los caminos $y-y_0=m(x-x_0)$: por todos da $f(P_0)+g(P_0)$, así que existe.`, r`Los caminos solo sirven para probar que un límite **no** existe. Que coincidan por infinitos caminos no prueba nada.`],
      [r`Como $f$ y $g$ tienen derivadas parciales en $P_0$, $f+g$ es continua.`, r`La hipótesis es continuidad, no derivabilidad. Además, en varias variables tener derivadas parciales no implica continuidad.`],
    ],
  },
  {
    id: 'limite-producto-escalar', modulo: 'm04', titulo: 'Límite del producto escalar de funciones vectoriales', finales: [['2025-03-10','1b']],
    hipotesis: r`$\vec u(t)$ y $\vec v(t)$ son funciones vectoriales del plano con $\lim_{t\to a}\vec u(t)=\vec A$ y $\lim_{t\to a}\vec v(t)=\vec B$.`,
    tesis: r`$\lim_{t\to a}[\vec u(t)\cdot\vec v(t)]=\vec A\cdot\vec B$.`,
    pasos: [
      r`Por componentes: $\vec u=(u_1,u_2)$, $\vec v=(v_1,v_2)$, $\vec A=(A_1,A_2)$, $\vec B=(B_1,B_2)$.`,
      r`Una función vectorial tiene límite si y solo si cada componente lo tiene: $u_i\to A_i$ y $v_i\to B_i$ cuando $t\to a$.`,
      r`El producto escalar es una función **real**: $\vec u\cdot\vec v=u_1v_1+u_2v_2$.`,
      r`Por las propiedades del límite de productos y sumas de funciones reales: $\lim(u_1v_1+u_2v_2)=A_1B_1+A_2B_2=\vec A\cdot\vec B$.`,
    ],
    trampas: [
      [r`$\vec u\cdot\vec v$ es un vector, así que su límite se toma componente a componente: $(A_1B_1,\,A_2B_2)$.`, r`El producto escalar es un número, no un vector.`],
      [r`Por Cauchy-Schwarz, $|\vec u\cdot\vec v|\le|\vec u|\,|\vec v|$, así que el límite es $|\vec A|\,|\vec B|$.`, r`La desigualdad da una cota, no el valor. El límite es $\vec A\cdot\vec B=|\vec A|\,|\vec B|\cos\theta$.`],
    ],
  },
  {
    id: 'modulo-constante', modulo: 'm04', titulo: 'Si el módulo es constante, la derivada es perpendicular',
    hipotesis: r`$\vec r(t)$ es derivable y $|\vec r(t)|=c$ constante.`,
    tesis: r`$\vec r(t)\cdot\vec r\,{}'(t)=0$. Por ejemplo, $\vec T\perp\vec T\,{}'$: por eso $\vec N$ es normal a la curva.`,
    pasos: [
      r`$\vec r(t)\cdot\vec r(t)=|\vec r(t)|^2=c^2$ para todo $t$.`,
      r`Se deriva respecto de $t$; a la derecha queda $0$ porque $c^2$ es constante.`,
      r`Por la derivada del producto escalar, a la izquierda: $\vec r\,{}'\cdot\vec r+\vec r\cdot\vec r\,{}'=2\,\vec r\cdot\vec r\,{}'$.`,
      r`Entonces $2\,\vec r\cdot\vec r\,{}'=0$: $\vec r$ y $\vec r\,{}'$ son perpendiculares.`,
    ],
    trampas: [
      [r`Se deriva $|\vec r|=c$ y queda $|\vec r\,{}'|=0$: $\vec r$ es constante.`, r`La derivada del módulo no es el módulo de la derivada. En una circunferencia $|\vec r|$ es constante y $\vec r\,{}'\neq\vec0$.`],
      [r`Por la regla del producto, $\frac{d}{dt}(\vec r\cdot\vec r)=\vec r\,{}'\cdot\vec r\,{}'$.`, r`La regla del producto suma dos términos: $\vec r\,{}'\cdot\vec r+\vec r\cdot\vec r\,{}'$.`],
    ],
  },
  {
    id: 'valor-medio', modulo: 'm05', titulo: 'Teorema del valor medio para dos variables', finales: [['2024-07-26','1b']],
    hipotesis: r`$f_x$ y $f_y$ existen en un entorno de $P_0(x_0,y_0)$ que contiene al rectángulo de vértices $P_0$ y $(x_0+h,\,y_0+k)$.`,
    tesis: r`$\Delta f=f(x_0+h,y_0+k)-f(x_0,y_0)=h\,f_x(x_0+\theta_1h,\,y_0+k)+k\,f_y(x_0,\,y_0+\theta_2k)$, con $0<\theta_1,\theta_2<1$.`,
    pasos: [
      r`Se suma y resta $f(x_0,y_0+k)$: $\Delta f=[f(x_0+h,y_0+k)-f(x_0,y_0+k)]+[f(x_0,y_0+k)-f(x_0,y_0)]$.`,
      [
        r`En el primer corchete solo varía $x$: con $g(x)=f(x,y_0+k)$, derivable porque existe $f_x$, Lagrange da $h\,f_x(x_0+\theta_1h,\,y_0+k)$.`,
        r`En el segundo solo varía $y$: con $\varphi(y)=f(x_0,y)$, Lagrange da $k\,f_y(x_0,\,y_0+\theta_2k)$.`,
      ],
      r`Sumando los dos resultados queda la tesis.`,
    ],
    trampas: [
      [r`Por Lagrange, $\Delta f=h\,f_x(x_0,y_0)+k\,f_y(x_0,y_0)$ exactamente.`, r`Eso es el diferencial, que solo aproxima $\Delta f$. Lagrange evalúa las derivadas en puntos intermedios.`],
      [r`Como $\theta_1$ y $\theta_2$ salen del mismo teorema, son iguales.`, r`Salen de aplicar Lagrange a dos funciones distintas; en general son distintos.`],
    ],
  },
  {
    id: 'schwarz', modulo: 'm06', titulo: 'Teorema de Schwarz',
    hipotesis: r`$f$, $f_x$, $f_y$, $f_{xy}$ y $f_{yx}$ existen y son continuas en un entorno de $P_0$.`,
    tesis: r`$f_{xy}(P_0)=f_{yx}(P_0)$.`,
    pasos: [
      r`Se define la diferencia segunda $\Delta=f(x_0+h,y_0+k)-f(x_0+h,y_0)-f(x_0,y_0+k)+f(x_0,y_0)$.`,
      [
        r`Con $\varphi(x)=f(x,y_0+k)-f(x,y_0)$ es $\Delta=\varphi(x_0+h)-\varphi(x_0)$. Lagrange en $x$ y después en $y$ sobre $f_x$: $\Delta=hk\,f_{xy}(x_0+\theta_1h,\,y_0+\theta_2k)$.`,
        r`Con $\psi(y)=f(x_0+h,y)-f(x_0,y)$ es $\Delta=\psi(y_0+k)-\psi(y_0)$. Lagrange en $y$ y después en $x$ sobre $f_y$: $\Delta=hk\,f_{yx}(x_0+\theta_3h,\,y_0+\theta_4k)$.`,
      ],
      r`Se igualan las dos expresiones y se divide por $hk\neq0$: $f_{xy}(x_0+\theta_1h,\,y_0+\theta_2k)=f_{yx}(x_0+\theta_3h,\,y_0+\theta_4k)$.`,
      r`Con $h,k\to0$ los dos puntos tienden a $P_0$, y por la **continuidad** de las cruzadas, $f_{xy}(P_0)=f_{yx}(P_0)$.`,
    ],
    trampas: [
      [r`Como $\theta_1=\theta_3$ y $\theta_2=\theta_4$, las dos cruzadas están evaluadas en el mismo punto y son iguales.`, r`Los $\theta$ son distintos. Por eso hace falta pasar al límite.`],
      [r`Se pasa al límite sin usar continuidad: basta con que existan las cruzadas.`, r`Sin continuidad no se puede asegurar que $f_{xy}(x_0+\theta_1h,\dots)\to f_{xy}(P_0)$. Hay funciones con cruzadas distintas en un punto.`],
    ],
  },
  {
    id: 'regla-cadena', modulo: 'm07', titulo: 'Regla de la cadena',
    hipotesis: r`$z=f(u,v)$ es diferenciable; $u=u(x,y)$ y $v=v(x,y)$ tienen derivadas parciales respecto de $x$.`,
    tesis: r`$z_x=f_u\,u_x+f_v\,v_x$.`,
    pasos: [
      r`Se da a $x$ un incremento $\Delta x$ con $y$ fijo; eso produce incrementos $\Delta u$ y $\Delta v$.`,
      r`Como $f$ es diferenciable: $\Delta z=f_u\Delta u+f_v\Delta v+\varepsilon_1\Delta u+\varepsilon_2\Delta v$, con $\varepsilon_1,\varepsilon_2\to0$ si $\Delta u,\Delta v\to0$.`,
      r`Se divide por $\Delta x$: $\frac{\Delta z}{\Delta x}=f_u\frac{\Delta u}{\Delta x}+f_v\frac{\Delta v}{\Delta x}+\varepsilon_1\frac{\Delta u}{\Delta x}+\varepsilon_2\frac{\Delta v}{\Delta x}$.`,
      r`Con $\Delta x\to0$: $\frac{\Delta u}{\Delta x}\to u_x$, $\frac{\Delta v}{\Delta x}\to v_x$, y $\Delta u,\Delta v\to0$, así que $\varepsilon_1,\varepsilon_2\to0$. Queda $z_x=f_u\,u_x+f_v\,v_x$.`,
    ],
    trampas: [
      [r`Como $f$ tiene derivadas parciales, $\Delta z=f_u\Delta u+f_v\Delta v$ exactamente.`, r`Hace falta que $f$ sea diferenciable, y aun así la igualdad lleva los términos con $\varepsilon$.`],
      [r`$\varepsilon_1\frac{\Delta u}{\Delta x}$ tiende a $\varepsilon_1u_x$, que no se anula.`, r`$\varepsilon_1$ también tiende a cero, así que el producto tiende a $0\cdot u_x=0$.`],
    ],
  },
  {
    id: 'euler', modulo: 'm07', titulo: 'Teorema de Euler para funciones homogéneas',
    hipotesis: r`$f(x,y)$ es diferenciable y homogénea de grado $k$: $f(tx,ty)=t^kf(x,y)$ para todo $t>0$.`,
    tesis: r`$x\,f_x+y\,f_y=k\,f$.`,
    pasos: [
      r`Se parte de $f(tx,ty)=t^kf(x,y)$ y se deriva respecto de $t$, con $x$ e $y$ fijos.`,
      [
        r`A la izquierda, regla de la cadena con $u=tx$, $v=ty$: $f_u(tx,ty)\,x+f_v(tx,ty)\,y$.`,
        r`A la derecha: $k\,t^{k-1}f(x,y)$.`,
      ],
      r`Se toma $t=1$: $x\,f_x(x,y)+y\,f_y(x,y)=k\,f(x,y)$.`,
    ],
    trampas: [
      [r`Se deriva respecto de $x$: $t\,f_x(tx,ty)=t^kf_x(x,y)$, y con $t=1$ queda la tesis.`, r`Eso prueba que $f_x$ es homogénea de grado $k-1$, no el teorema de Euler. Hay que derivar respecto de $t$.`],
      [r`Se toma $t=0$ para simplificar.`, r`Con $t=0$ todo se anula y no queda nada. Con $t=1$ se recupera $f(x,y)$.`],
    ],
  },
  {
    id: 'implicita', modulo: 'm08', titulo: 'Derivada de una función implícita',
    hipotesis: r`$F(x,y)=0$ define $y=y(x)$ derivable en un entorno de $x_0$; $F$ es diferenciable y $F_y\neq0$.`,
    tesis: r`$y'=-\frac{F_x}{F_y}$.`,
    pasos: [
      r`Como $y(x)$ cumple la ecuación, $F(x,y(x))=0$ para todo $x$ del entorno.`,
      r`Esa función de $x$ es constante, así que su derivada total respecto de $x$ es cero.`,
      r`Por la regla de la cadena: $F_x\cdot1+F_y\cdot y'=0$.`,
      r`Como $F_y\neq0$, se despeja: $y'=-\frac{F_x}{F_y}$.`,
    ],
    trampas: [
      [r`Se despeja $y$ de $F(x,y)=0$ y se deriva.`, r`La gracia del teorema es no despejar, que muchas veces es imposible.`],
      [r`Por la regla de la cadena: $F_x+F_y=0$, porque $x$ e $y$ son independientes.`, r`$y$ depende de $x$: el segundo término lleva $y'$.`],
    ],
  },
  {
    id: 'derivada-direccional', modulo: 'm09', titulo: 'Derivada direccional con el gradiente',
    hipotesis: r`$f$ es diferenciable en $P_0$ y $\vec u=(\cos\alpha,\operatorname{sen}\alpha)$ es unitario.`,
    tesis: r`$D_{\vec u}f(P_0)=\nabla f(P_0)\cdot\vec u$.`,
    pasos: [
      r`Se define $g(\rho)=f(x_0+\rho\cos\alpha,\;y_0+\rho\operatorname{sen}\alpha)$: $f$ sobre la recta por $P_0$ en la dirección $\vec u$.`,
      r`Por la definición de derivada direccional, $D_{\vec u}f(P_0)=\lim_{\rho\to0}\frac{g(\rho)-g(0)}{\rho}=g'(0)$.`,
      r`Como $f$ es diferenciable, vale la regla de la cadena con $x=x_0+\rho\cos\alpha$, $y=y_0+\rho\operatorname{sen}\alpha$: $g'(\rho)=f_x\cos\alpha+f_y\operatorname{sen}\alpha$.`,
      r`En $\rho=0$: $D_{\vec u}f(P_0)=f_x(P_0)\cos\alpha+f_y(P_0)\operatorname{sen}\alpha=\nabla f(P_0)\cdot\vec u$.`,
    ],
    trampas: [
      [r`Alcanza con que existan $f_x$ y $f_y$ en $P_0$ para aplicar la regla de la cadena.`, r`La regla de la cadena pide $f$ diferenciable. Con solo derivadas parciales la fórmula puede fallar.`],
      [r`No hace falta que $\vec u$ sea unitario: se usa cualquier vector de la dirección.`, r`Con $|\vec u|\neq1$ el resultado queda multiplicado por $|\vec u|$. Primero se normaliza.`],
    ],
  },
  {
    id: 'derivada-maxima', modulo: 'm09', titulo: 'La derivada direccional es máxima en la dirección del gradiente',
    hipotesis: r`$f$ es diferenciable en $P_0$ y $\nabla f(P_0)\neq\vec0$.`,
    tesis: r`El máximo de $D_{\vec u}f(P_0)$ se alcanza con $\vec u$ en la dirección de $\nabla f(P_0)$ y vale $|\nabla f(P_0)|$.`,
    pasos: [
      r`Por el teorema anterior, $D_{\vec u}f(P_0)=\nabla f(P_0)\cdot\vec u$.`,
      r`Por la definición de producto escalar, $\nabla f\cdot\vec u=|\nabla f|\,|\vec u|\cos\theta$, con $\theta$ el ángulo entre ellos.`,
      r`Como $\vec u$ es unitario, $D_{\vec u}f=|\nabla f|\cos\theta$.`,
      r`$\cos\theta$ es máximo, igual a $1$, con $\theta=0$: $\vec u$ apunta como $\nabla f$ y el máximo es $|\nabla f(P_0)|$.`,
    ],
    trampas: [
      [r`El máximo se da con $\theta=\frac\pi2$, con $\vec u$ tangente a la curva de nivel.`, r`Con $\theta=\frac\pi2$ la derivada direccional vale cero: es la dirección en la que $f$ no cambia.`],
      [r`Como $|\vec u|=1$, $D_{\vec u}f=|\nabla f|$ en toda dirección.`, r`Se olvidó el $\cos\theta$.`],
    ],
  },
  {
    id: 'gradiente-normal', modulo: 'm10', titulo: 'El gradiente es normal a la superficie de nivel',
    hipotesis: r`$S: F(x,y,z)=0$, con $F$ diferenciable y $\nabla F(P_0)\neq\vec0$, $P_0\in S$.`,
    tesis: r`$\nabla F(P_0)$ es normal a $S$, y el plano tangente es $F_x(P_0)(x-x_0)+F_y(P_0)(y-y_0)+F_z(P_0)(z-z_0)=0$.`,
    pasos: [
      r`Sea $\vec r(t)=(x(t),y(t),z(t))$ una curva **cualquiera** contenida en $S$, derivable, con $\vec r(t_0)=P_0$.`,
      r`Como la curva está en $S$: $F(x(t),y(t),z(t))=0$ para todo $t$.`,
      r`Se deriva con la regla de la cadena: $F_x\,x'+F_y\,y'+F_z\,z'=\nabla F\cdot\vec r\,{}'(t)=0$.`,
      r`En $t_0$, $\nabla F(P_0)\perp\vec r\,{}'(t_0)$. Como la curva era cualquiera, $\nabla F(P_0)$ es perpendicular a todas las tangentes: es normal a $S$.`,
      r`El plano tangente es el que pasa por $P_0$ con normal $\nabla F(P_0)$: queda la tesis.`,
    ],
    trampas: [
      [r`Se elige la recta $x=x_0+t$, $y=y_0+t$, $z=z_0+t$, que pasa por $P_0$.`, r`La curva tiene que estar sobre $S$ y ser arbitraria; con una sola curva particular no se prueba nada para todas.`],
      [r`$\nabla F(P_0)$ es tangente a $S$, así que es un vector director del plano tangente.`, r`Es perpendicular a todas las tangentes: es la normal, no un director.`],
    ],
  },
  {
    id: 'superficies-ortogonales', modulo: 'm10', titulo: 'Superficies que se cortan ortogonalmente', finales: [['xx-11-25','1a']],
    hipotesis: r`Las superficies $z=g(x,y)$ y $z=h(x,y)$, diferenciables, se cortan ortogonalmente en $P_0$.`,
    tesis: r`$g_x(P_0)h_x(P_0)+g_y(P_0)h_y(P_0)+1=0$.`,
    pasos: [
      r`Se escriben como superficies de nivel: $G(x,y,z)=g(x,y)-z=0$ y $H(x,y,z)=h(x,y)-z=0$.`,
      r`Sus normales son los gradientes: $\nabla G=(g_x,\,g_y,\,-1)$ y $\nabla H=(h_x,\,h_y,\,-1)$.`,
      r`Cortarse ortogonalmente significa que los planos tangentes son perpendiculares, es decir, que las normales lo son: $\nabla G(P_0)\cdot\nabla H(P_0)=0$.`,
      r`Desarrollando: $g_xh_x+g_yh_y+(-1)(-1)=g_xh_x+g_yh_y+1=0$.`,
    ],
    trampas: [
      [r`Las normales son $(g_x,\,g_y,\,1)$ y $(h_x,\,h_y,\,-1)$.`, r`Las dos salen de escribir la superficie como $f(x,y)-z=0$: ambas terminan en $-1$. Mezclar signos cambia el $+1$ por $-1$.`],
      [r`Ortogonales significa normales paralelas: $\nabla G\times\nabla H=\vec0$.`, r`Normales paralelas significa superficies tangentes, no ortogonales.`],
    ],
  },
  {
    id: 'tangente-interseccion', modulo: 'm10', titulo: 'Recta tangente a la intersección de dos superficies', finales: [['2025-02-21','1b']],
    hipotesis: r`$C$ es la intersección de $z=f(x,y)$ y $G(x,y,z)=0$, con $f$ y $G$ diferenciables y $\nabla F(P_0)\times\nabla G(P_0)\neq\vec0$, donde $F=f(x,y)-z$.`,
    tesis: r`La recta tangente a $C$ en $P_0$ es $\frac{x-x_0}{a}=\frac{y-y_0}{b}=\frac{z-z_0}{c}$, con $(a,b,c)=\nabla F(P_0)\times\nabla G(P_0)$.`,
    pasos: [
      r`Se escribe la primera superficie como $F(x,y,z)=f(x,y)-z=0$, con $\nabla F=(f_x,\,f_y,\,-1)$.`,
      r`La tangente a $C$ está en el plano tangente de cada superficie, así que es perpendicular a $\nabla F(P_0)$ y a $\nabla G(P_0)$.`,
      r`Un vector perpendicular a los dos es su producto vectorial: $\vec d=\nabla F(P_0)\times\nabla G(P_0)=(a,b,c)$, no nulo por hipótesis.`,
      r`La recta pasa por $P_0$ con dirección $\vec d$: queda la tesis.`,
    ],
    trampas: [
      [r`La dirección es $\nabla F(P_0)+\nabla G(P_0)$.`, r`La suma de las normales no es perpendicular a ninguna de las dos en general.`],
      [r`La dirección es $\nabla F(P_0)\cdot\nabla G(P_0)$.`, r`El producto escalar es un número; para un vector perpendicular a ambos se usa el producto vectorial.`],
    ],
  },
  {
    id: 'constantes-diferenciabilidad', modulo: 'm11', titulo: 'Las constantes de la diferenciabilidad son las derivadas parciales', finales: [['2024-09-30','1b']],
    hipotesis: r`$f$ es diferenciable en $P_0$: $\Delta f=\sum_{j=1}^nA_j\Delta x_j+\sum_{j=1}^n\varepsilon_j\Delta x_j$, con $A_j$ constantes y $\varepsilon_j\to0$ cuando $(\Delta x_1,\dots,\Delta x_n)\to\vec0$.`,
    tesis: r`$A_i=\frac{\partial f}{\partial x_i}(P_0)$ para cada $i$.`,
    pasos: [
      r`Se toma un incremento solo en $x_i$: $\Delta x_j=0$ para $j\neq i$. La definición queda $\Delta_if=A_i\Delta x_i+\varepsilon_i\Delta x_i$.`,
      r`Se divide por $\Delta x_i\neq0$: $\frac{\Delta_if}{\Delta x_i}=A_i+\varepsilon_i$.`,
      r`Con $\Delta x_i\to0$, $\varepsilon_i\to0$: el límite del cociente incremental existe y vale $A_i$.`,
      r`Ese límite es, por definición, $\frac{\partial f}{\partial x_i}(P_0)$.`,
    ],
    trampas: [
      [r`Se toman todos los incrementos iguales, $\Delta x_j=h$, y se divide por $h$.`, r`Así se obtiene la suma $A_1+\dots+A_n$, no cada constante por separado.`],
      [r`El término $\varepsilon_i\Delta x_i$ es chico, así que se lo iguala a cero antes de dividir.`, r`No se descarta: se divide y después se pasa al límite, donde $\varepsilon_i\to0$.`],
    ],
  },
  {
    id: 'diferenciable-continua', modulo: 'm11', titulo: 'Diferenciable implica continua',
    hipotesis: r`$f$ es diferenciable en $P_0$.`,
    tesis: r`$f$ es continua en $P_0$.`,
    pasos: [
      r`Por ser diferenciable: $\Delta f=A_1\Delta x+A_2\Delta y+\varepsilon_1\Delta x+\varepsilon_2\Delta y$.`,
      r`Cuando $(\Delta x,\Delta y)\to(0,0)$ cada término tiende a cero: los $A_i$ son constantes y $\varepsilon_i\to0$.`,
      r`Entonces $\lim\Delta f=0$, es decir, $\lim_{(x,y)\to P_0}f(x,y)=f(P_0)$: $f$ es continua en $P_0$.`,
    ],
    trampas: [
      [r`Como existen $f_x$ y $f_y$ en $P_0$, $f$ es continua.`, r`Falso en varias variables: $\frac{xy^2}{x^3+y^3}$ con $f(0,0)=0$ tiene derivadas parciales en el origen y no es continua.`],
      [r`Por lo mismo, toda función continua es diferenciable.`, r`El recíproco es falso: $\sqrt{x^2+y^2}$ es continua en el origen y no es diferenciable ahí.`],
    ],
  },
  {
    id: 'condicion-necesaria', modulo: 'm12', titulo: 'Condición necesaria de extremo',
    hipotesis: r`$f$ tiene un extremo relativo en el punto interior $P_0$ y existen $f_x(P_0)$ y $f_y(P_0)$.`,
    tesis: r`$f_x(P_0)=f_y(P_0)=0$.`,
    pasos: [
      r`Se fija $y=y_0$: $g(x)=f(x,y_0)$ es una función de una variable.`,
      r`Si $f$ tiene, por ejemplo, un máximo relativo en $P_0$, entonces $f(x,y_0)\le f(x_0,y_0)$ cerca de $x_0$: $g$ tiene un máximo relativo en $x_0$.`,
      r`$g$ es derivable en $x_0$ con $g'(x_0)=f_x(P_0)$, y por Fermat en una variable, $g'(x_0)=0$.`,
      r`Igual, fijando $x=x_0$ con $\varphi(y)=f(x_0,y)$: $f_y(P_0)=0$.`,
    ],
    trampas: [
      [r`Por lo tanto, si $\nabla f(P_0)=\vec0$, $f$ tiene un extremo en $P_0$.`, r`El recíproco es falso: en un punto de silla el gradiente es nulo y no hay extremo.`],
      [r`Como $D=f_{xx}f_{yy}-f_{xy}^2>0$, hay extremo y las derivadas se anulan.`, r`El hessiano es una condición suficiente que se usa después; además pide derivadas segundas, que no están en la hipótesis.`],
    ],
  },
  {
    id: 'lagrange', modulo: 'm12', titulo: 'Multiplicadores de Lagrange',
    hipotesis: r`$f$ y $\varphi$ son de clase $C^1$; $f$ tiene un extremo en $P_0$ sujeto a $\varphi(x,y)=0$, y $\nabla\varphi(P_0)\neq\vec0$.`,
    tesis: r`Existe $\lambda$ tal que $\nabla f(P_0)+\lambda\nabla\varphi(P_0)=\vec0$.`,
    pasos: [
      r`Como $\nabla\varphi(P_0)\neq\vec0$, supongamos $\varphi_y(P_0)\neq0$: la restricción define $y=y(x)$ cerca de $P_0$, con $y'=-\frac{\varphi_x}{\varphi_y}$.`,
      r`Sobre la restricción, $f$ es la función de una variable $g(x)=f(x,y(x))$, que tiene un extremo relativo en $x_0$.`,
      r`Entonces $g'(x_0)=0$; por la regla de la cadena, $f_x+f_y\,y'=f_x-f_y\frac{\varphi_x}{\varphi_y}=0$ en $P_0$.`,
      r`Se define $\lambda=-\frac{f_y(P_0)}{\varphi_y(P_0)}$, con lo que $f_y+\lambda\varphi_y=0$.`,
      r`Reemplazando $\lambda$ en la ecuación anterior: $f_x+\lambda\varphi_x=0$. Junto con $\varphi=0$, es el sistema de Lagrange.`,
    ],
    trampas: [
      [r`Como $f$ tiene un extremo en $P_0$, $\nabla f(P_0)=\vec0$.`, r`Es un extremo **condicionado**: el gradiente de $f$ no tiene por qué anularse, solo ser paralelo a $\nabla\varphi$.`],
      [r`En $P_0$, $\nabla f$ y $\nabla\varphi$ son perpendiculares.`, r`Son paralelos: eso dice $\nabla f=-\lambda\nabla\varphi$.`],
    ],
  },
  {
    id: 'valor-medio-doble', modulo: 'm13', titulo: 'Teorema del valor medio para integrales dobles',
    hipotesis: r`$f$ es continua en la región $R$, cerrada, acotada y conexa, de área $A>0$.`,
    tesis: r`Existe $P_0\in R$ tal que $\iint_Rf\,dA=f(P_0)\,A$.`,
    pasos: [
      r`Por ser continua en un conjunto cerrado y acotado, $f$ alcanza un mínimo $m$ y un máximo $M$ en $R$: $m\le f\le M$.`,
      r`Integrando la desigualdad (monotonía de la integral): $mA\le\iint_Rf\,dA\le MA$.`,
      r`Dividiendo por $A>0$: $m\le\frac1A\iint_Rf\,dA\le M$.`,
      r`Por el teorema del valor intermedio, existe $P_0\in R$ con $f(P_0)=\frac1A\iint_Rf\,dA$. Multiplicando por $A$ queda la tesis.`,
    ],
    trampas: [
      [r`El punto $P_0$ es el centro de $R$.`, r`El teorema asegura que $P_0$ existe, no dice dónde está.`],
      [r`Como $m\le f\le M$, la integral está entre $m$ y $M$.`, r`Al integrar aparece el área: queda entre $mA$ y $MA$.`],
    ],
  },
  {
    id: 'linealidad-triple', modulo: 'm14', titulo: 'Linealidad de la integral triple', finales: [['2024-12-06','2a'], ['2024-07-26','2b']],
    hipotesis: r`$g$ es continua en la región cerrada y acotada $R$, de volumen $V$.`,
    tesis: r`$\iiint_R\big(g(x,y,z)+7\big)\,dV=\iiint_Rg\,dV+7V$.`,
    pasos: [
      r`$g$ es continua en $R$, así que es integrable; la constante $7$ también.`,
      r`Se parte $R$ en celdas de volumen $\Delta V_i$ con un punto $P_i$ en cada una. La suma de Riemann de $g+7$ es $\sum(g(P_i)+7)\Delta V_i$.`,
      r`Por las propiedades de la sumatoria: $\sum(g(P_i)+7)\Delta V_i=\sum g(P_i)\Delta V_i+7\sum\Delta V_i$.`,
      r`Al tender a cero la norma de la partición, $\sum g(P_i)\Delta V_i\to\iiint_Rg\,dV$ y $\sum\Delta V_i\to V$: queda la tesis.`,
    ],
    trampas: [
      [r`$\iiint_R7\,dV=7$, porque la integral de una constante es la constante.`, r`La integral de una constante es la constante por el volumen: $7V$.`],
      [r`Se integra primero en $z$: $\int(g+7)\,dz=\int g\,dz+7$.`, r`$\int_{h_1}^{h_2}7\,dz=7(h_2-h_1)$, no $7$.`],
    ],
  },
  {
    id: 'jacobiano-polares', modulo: 'm15', titulo: 'Jacobiano de las coordenadas polares',
    hipotesis: r`$x=r\cos\theta$, $y=r\operatorname{sen}\theta$, con $r\ge0$.`,
    tesis: r`$\left|\frac{\partial(x,y)}{\partial(r,\theta)}\right|=r$, es decir, $dA=r\,dr\,d\theta$.`,
    pasos: [
      r`Derivadas: $x_r=\cos\theta$, $x_\theta=-r\operatorname{sen}\theta$, $y_r=\operatorname{sen}\theta$, $y_\theta=r\cos\theta$.`,
      r`$J=\begin{vmatrix}x_r&x_\theta\\y_r&y_\theta\end{vmatrix}=\cos\theta\cdot r\cos\theta-(-r\operatorname{sen}\theta)\operatorname{sen}\theta=r\cos^2\theta+r\operatorname{sen}^2\theta$.`,
      r`$J=r(\cos^2\theta+\operatorname{sen}^2\theta)=r$, y como $r\ge0$, $|J|=r$.`,
    ],
    trampas: [
      [r`$J=r\cos^2\theta-r\operatorname{sen}^2\theta=r\cos2\theta$.`, r`$x_\theta=-r\operatorname{sen}\theta$: al restar el producto cruzado, el signo menos se vuelve más.`],
      [r`$dA=dr\,d\theta$, porque el cambio de coordenadas no cambia el área.`, r`Sí la cambia: un rectángulo $\Delta r\,\Delta\theta$ se convierte en un sector de área aproximada $r\,\Delta r\,\Delta\theta$.`],
    ],
  },
  {
    id: 'jacobiano-elipticas', modulo: 'm15', titulo: 'Jacobiano de las coordenadas polares elípticas', finales: [['2025-05','2b'], ['2024-12-20','2b']],
    hipotesis: r`$x=a\,r\cos\theta$, $y=b\,r\operatorname{sen}\theta$, con $a,b>0$ y $r\ge0$.`,
    tesis: r`$|J|=ab\,r$, y la elipse $\frac{x^2}{a^2}+\frac{y^2}{b^2}\le1$ se convierte en $0\le r\le1$, $0\le\theta\le2\pi$.`,
    pasos: [
      r`Derivadas: $x_r=a\cos\theta$, $x_\theta=-a\,r\operatorname{sen}\theta$, $y_r=b\operatorname{sen}\theta$, $y_\theta=b\,r\cos\theta$.`,
      r`$J=a\cos\theta\cdot b\,r\cos\theta+a\,r\operatorname{sen}\theta\cdot b\operatorname{sen}\theta=ab\,r(\cos^2\theta+\operatorname{sen}^2\theta)=ab\,r$.`,
      r`Reemplazando en la elipse: $\frac{a^2r^2\cos^2\theta}{a^2}+\frac{b^2r^2\operatorname{sen}^2\theta}{b^2}=r^2\le1$, o sea $0\le r\le1$.`,
    ],
    trampas: [
      [r`$|J|=r$, como en polares.`, r`Los factores $a$ y $b$ estiran la región: aparecen en el jacobiano.`],
      [r`La elipse queda $0\le r\le ab$.`, r`Justamente las constantes se eligen para que la elipse quede $r\le1$.`],
    ],
  },
  {
    id: 'jacobiano-esfericas', modulo: 'm16', titulo: 'Jacobiano de las coordenadas esféricas', finales: [['2024-05-24','2a'], ['2024-07-26','2a']],
    hipotesis: r`$x=\rho\operatorname{sen}\varphi\cos\theta$, $y=\rho\operatorname{sen}\varphi\operatorname{sen}\theta$, $z=\rho\cos\varphi$, con $\rho\ge0$ y $0\le\varphi\le\pi$.`,
    tesis: r`$\left|\frac{\partial(x,y,z)}{\partial(\rho,\varphi,\theta)}\right|=\rho^2\operatorname{sen}\varphi$, es decir, $dV=\rho^2\operatorname{sen}\varphi\,d\rho\,d\varphi\,d\theta$.`,
    pasos: [
      r`$J=\begin{vmatrix}\operatorname{sen}\varphi\cos\theta&\rho\cos\varphi\cos\theta&-\rho\operatorname{sen}\varphi\operatorname{sen}\theta\\\operatorname{sen}\varphi\operatorname{sen}\theta&\rho\cos\varphi\operatorname{sen}\theta&\rho\operatorname{sen}\varphi\cos\theta\\\cos\varphi&-\rho\operatorname{sen}\varphi&0\end{vmatrix}$`,
      r`Se desarrolla por la tercera fila, que tiene un cero: $J=\cos\varphi\cdot\rho^2\operatorname{sen}\varphi\cos\varphi+\rho\operatorname{sen}\varphi\cdot\rho\operatorname{sen}^2\varphi$.`,
      r`$J=\rho^2\operatorname{sen}\varphi(\cos^2\varphi+\operatorname{sen}^2\varphi)=\rho^2\operatorname{sen}\varphi$.`,
      r`Como $0\le\varphi\le\pi$, $\operatorname{sen}\varphi\ge0$ y $|J|=\rho^2\operatorname{sen}\varphi$.`,
    ],
    trampas: [
      [r`$dV=\operatorname{sen}\varphi\,d\rho\,d\varphi\,d\theta$.`, r`Falta $\rho^2$. Es el error del verdadero o falso del final del 24 de mayo de 2024 sobre el volumen de la esfera.`],
      [r`Como $\varphi$ va de $0$ a $2\pi$, hay que tomar valor absoluto en $\operatorname{sen}\varphi$.`, r`$\varphi$ va de $0$ a $\pi$; el que da la vuelta completa es $\theta$.`],
    ],
  },
  {
    id: 'inercia-eje-y', modulo: 'm18', titulo: 'Momento de inercia de un sólido respecto del eje y', finales: [['2024-05-24','2b']],
    hipotesis: r`Sólido $Q$ con densidad $\delta(x,y,z)$ continua.`,
    tesis: r`$I_y=\iiint_Q(x^2+z^2)\,\delta(x,y,z)\,dV$.`,
    pasos: [
      r`Se parte $Q$ en celdas de volumen $\Delta V_i$ con un punto $(x_i,y_i,z_i)$ en cada una.`,
      r`En una celda chica la densidad es casi constante: su masa es $\Delta m_i\approx\delta(x_i,y_i,z_i)\,\Delta V_i$.`,
      r`La distancia de la celda al eje $y$ es $d_i=\sqrt{x_i^2+z_i^2}$; como partícula, su momento de inercia es $d_i^2\,\Delta m_i=(x_i^2+z_i^2)\,\delta\,\Delta V_i$.`,
      r`Se suman todas las celdas y, al tender a cero la norma de la partición, la suma de Riemann tiende a $\iiint_Q(x^2+z^2)\,\delta\,dV$.`,
    ],
    trampas: [
      [r`La distancia al eje $y$ es $|y_i|$.`, r`$|y_i|$ es la distancia al plano $xz$. Al eje $y$ se mide con las otras dos coordenadas.`],
      [r`El momento de inercia de cada celda es $d_i\,\Delta m_i$.`, r`Eso es un momento estático (de primer orden). El de inercia lleva la distancia al cuadrado.`],
    ],
  },
  {
    id: 'rot-gradiente', modulo: 'm19', titulo: 'El rotor de un gradiente es nulo',
    hipotesis: r`$f(x,y,z)$ es de clase $C^2$.`,
    tesis: r`$\operatorname{rot}\nabla f=\vec0$.`,
    pasos: [
      r`$\nabla f=(f_x,\,f_y,\,f_z)$.`,
      r`$\operatorname{rot}\nabla f=\begin{vmatrix}\vec i&\vec j&\vec k\\\partial_x&\partial_y&\partial_z\\f_x&f_y&f_z\end{vmatrix}=(f_{zy}-f_{yz})\,\vec i-(f_{zx}-f_{xz})\,\vec j+(f_{yx}-f_{xy})\,\vec k$.`,
      r`Como $f$ es $C^2$, por Schwarz las derivadas cruzadas son iguales y cada componente se anula.`,
    ],
    trampas: [
      [r`$\operatorname{rot}\nabla f=f_{xx}+f_{yy}+f_{zz}$.`, r`Esa es la divergencia del gradiente (el laplaciano), que es un número y no tiene por qué ser cero.`],
      [r`Las derivadas cruzadas son iguales siempre, sin pedir nada.`, r`Schwarz pide derivadas segundas continuas: por eso la hipótesis $C^2$.`],
    ],
  },
  {
    id: 'div-rot', modulo: 'm19', titulo: 'La divergencia de un rotor es nula',
    hipotesis: r`$\vec F=(P,Q,R)$ es de clase $C^2$.`,
    tesis: r`$\operatorname{div}(\operatorname{rot}\vec F)=0$.`,
    pasos: [
      r`$\operatorname{rot}\vec F=(R_y-Q_z,\;P_z-R_x,\;Q_x-P_y)$.`,
      r`$\operatorname{div}\operatorname{rot}\vec F=\frac{\partial}{\partial x}(R_y-Q_z)+\frac{\partial}{\partial y}(P_z-R_x)+\frac{\partial}{\partial z}(Q_x-P_y)=R_{yx}-Q_{zx}+P_{zy}-R_{xy}+Q_{xz}-P_{yz}$.`,
      r`Como $P$, $Q$ y $R$ son $C^2$, por Schwarz los términos se cancelan de a pares: queda $0$.`,
    ],
    trampas: [
      [r`$\operatorname{div}\operatorname{rot}\vec F$ es un vector; se prueba que cada componente es cero.`, r`La divergencia de un campo es un escalar.`],
      [r`$\operatorname{rot}\vec F=(Q_z-R_y,\;R_x-P_z,\;P_y-Q_x)$.`, r`Los signos están invertidos. El resultado final da igual, pero el rotor está mal calculado.`],
    ],
  },
  {
    id: 'centro-masa-alambre', modulo: 'm20', titulo: 'Centro de masa de un alambre', finales: [['2024-08-02','2a']],
    hipotesis: r`Alambre $C:\ \vec r(t)$, $a\le t\le b$, suave, con densidad $\delta(x,y,z)$ continua.`,
    tesis: r`$\bar x=\frac1m\int_Cx\,\delta\,ds$ (igual $\bar y$ y $\bar z$), con $m=\int_C\delta\,ds$ y $ds=|\vec r\,{}'(t)|\,dt$.`,
    pasos: [
      r`Se divide $C$ en arcos de longitud $\Delta s_i$ con un punto $(x_i,y_i,z_i)$ en cada uno; su masa es $\Delta m_i\approx\delta(x_i,y_i,z_i)\,\Delta s_i$.`,
      [
        r`Sumando y pasando al límite: $m=\int_C\delta\,ds$.`,
        r`Momento de cada arco respecto del plano $yz$: $x_i\,\Delta m_i$. Sumando y pasando al límite: $M_{yz}=\int_Cx\,\delta\,ds$ (igual $M_{xz}$ con $y$ y $M_{xy}$ con $z$).`,
      ],
      r`El centro de masa es el punto donde, concentrando toda la masa, se obtienen los mismos momentos: $\bar x\,m=M_{yz}$, de donde $\bar x=\frac{1}{m}\int_Cx\,\delta\,ds$.`,
      r`Para calcular se parametriza con $ds=|\vec r\,{}'(t)|\,dt$: $\bar x=\frac{\int_a^bx(t)\,\delta(\vec r(t))\,|\vec r\,{}'(t)|\,dt}{\int_a^b\delta(\vec r(t))\,|\vec r\,{}'(t)|\,dt}$.`,
    ],
    trampas: [
      [r`$ds=dt$, porque $t$ recorre la curva.`, r`$t$ es un parámetro, no la longitud de arco: $ds=|\vec r\,{}'(t)|\,dt$.`],
      [r`$\bar x=\frac1m\int_Cx\,ds$, sin la densidad, porque ya está en $m$.`, r`La densidad va en los dos lugares: pesa cada punto en el momento y en la masa.`],
    ],
  },
  {
    id: 'teorema-fundamental-linea', modulo: 'm20', titulo: 'Teorema fundamental de las integrales de línea',
    hipotesis: r`$f$ es de clase $C^1$ en una región que contiene a la curva suave $C:\ \vec r(t)$, $a\le t\le b$, que va de $A=\vec r(a)$ a $B=\vec r(b)$.`,
    tesis: r`$\int_C\nabla f\cdot d\vec r=f(B)-f(A)$.`,
    pasos: [
      r`Se parametriza: $\int_C\nabla f\cdot d\vec r=\int_a^b\nabla f(\vec r(t))\cdot\vec r\,{}'(t)\,dt$.`,
      r`Por la regla de la cadena, $\frac{d}{dt}f(\vec r(t))=f_x\,x'+f_y\,y'+f_z\,z'=\nabla f(\vec r(t))\cdot\vec r\,{}'(t)$.`,
      r`Entonces la integral es $\int_a^b\frac{d}{dt}f(\vec r(t))\,dt$, y por Barrow vale $f(\vec r(b))-f(\vec r(a))=f(B)-f(A)$.`,
    ],
    trampas: [
      [r`Como la integral no depende del camino, se elige el segmento de $A$ a $B$.`, r`La independencia del camino es la **consecuencia** del teorema; no se puede usar para probarlo.`],
      [r`$\nabla f(\vec r(t))\cdot\vec r\,{}'(t)=\frac{d}{dt}\nabla f(\vec r(t))$.`, r`Lo que se deriva es $f(\vec r(t))$, una función real; la derivada del gradiente es otra cosa.`],
    ],
  },
  {
    id: 'green', modulo: 'm20', titulo: 'Teorema de Green',
    hipotesis: r`$R$ es de tipo I y de tipo II; su borde $C$ se recorre en sentido antihorario; $P$ y $Q$ tienen derivadas continuas en una región que contiene a $R$.`,
    tesis: r`$\oint_CP\,dx+Q\,dy=\iint_R(Q_x-P_y)\,dA$.`,
    pasos: [
      r`Alcanza probar $\oint_CP\,dx=-\iint_RP_y\,dA$ viendo a $R$ como tipo I: $a\le x\le b$, $g_1(x)\le y\le g_2(x)$. La parte de $Q$ es análoga con $R$ de tipo II.`,
      r`Integrando primero en $y$, por Barrow: $\iint_RP_y\,dA=\int_a^b[P(x,g_2(x))-P(x,g_1(x))]\,dx$.`,
      r`En el borde: abajo $y=g_1(x)$ con $x$ de $a$ a $b$; arriba $y=g_2(x)$ con $x$ de $b$ a $a$; en los lados verticales $dx=0$.`,
      r`Entonces $\oint_CP\,dx=\int_a^bP(x,g_1(x))\,dx+\int_b^aP(x,g_2(x))\,dx=-\int_a^b[P(x,g_2(x))-P(x,g_1(x))]\,dx=-\iint_RP_y\,dA$.`,
      r`Sumando la parte análoga, $\oint_CQ\,dy=\iint_RQ_x\,dA$, queda el teorema.`,
    ],
    trampas: [
      [r`En sentido antihorario, el arco de arriba se recorre con $x$ de $a$ a $b$.`, r`Antihorario: abajo se va hacia la derecha y arriba hacia la izquierda, de $b$ a $a$.`],
      [r`En los lados verticales $dy=0$, así que no aportan.`, r`En un lado vertical lo que no cambia es $x$: $dx=0$.`],
    ],
  },
  {
    id: 'area-superficie', modulo: 'm21', titulo: 'Área de una superficie z = f(x,y)',
    hipotesis: r`$S:\ z=f(x,y)$ con $f_x$ y $f_y$ continuas sobre la proyección $D$ de $S$ en el plano $xy$.`,
    tesis: r`$A(S)=\iint_D\sqrt{1+f_x^2+f_y^2}\;dA$.`,
    pasos: [
      r`Se parametriza con $x$ e $y$: $\vec r(x,y)=(x,\,y,\,f(x,y))$, con $(x,y)\in D$; los vectores tangentes son $\vec r_x=(1,0,f_x)$ y $\vec r_y=(0,1,f_y)$.`,
      [
        r`Un rectángulo $\Delta x\,\Delta y$ de $D$ se transforma, aproximadamente, en el paralelogramo de lados $\vec r_x\Delta x$ y $\vec r_y\Delta y$, de área $|\vec r_x\times\vec r_y|\,\Delta x\,\Delta y$.`,
        r`$\vec r_x\times\vec r_y=(-f_x,\,-f_y,\,1)$, de módulo $\sqrt{1+f_x^2+f_y^2}$.`,
      ],
      r`Sumando las áreas de los paralelogramos y pasando al límite queda la tesis.`,
    ],
    trampas: [
      [r`$dS=dA$, porque la superficie se proyecta sobre $D$.`, r`Proyectar achica el área si la superficie está inclinada; el factor $\sqrt{1+f_x^2+f_y^2}\ge1$ lo corrige.`],
      [r`$|\vec r_x\times\vec r_y|=1+f_x+f_y$.`, r`El módulo es la raíz de la suma de los cuadrados.`],
    ],
  },
  {
    id: 'separable-exponencial', modulo: 'm22', titulo: 'Crecimiento exponencial', finales: [['2024-12-06','3a']],
    hipotesis: r`$x(t)>0$ es una población con $\frac{dx}{dt}=kx$ y $x(0)=5$.`,
    tesis: r`$x(t)=5e^{kt}$.`,
    pasos: [
      r`La ecuación es de variables separables: $\frac{dx}{x}=k\,dt$.`,
      r`Integrando: $\ln x=kt+C_1$ (sin valor absoluto porque $x>0$).`,
      r`Despejando: $x=e^{C_1}e^{kt}=Ce^{kt}$, con $C=e^{C_1}$.`,
      r`Con $x(0)=5$: $5=Ce^0=C$. Entonces $x(t)=5e^{kt}$.`,
    ],
    trampas: [
      [r`Integrando: $\frac{x^2}2=kt+C$.`, r`Se integró $x\,dx$; lo separado es $\frac{dx}{x}$, cuya primitiva es $\ln x$.`],
      [r`Despejando: $x=e^{kt}+C$, y con $x(0)=5$, $C=4$.`, r`$e^{kt+C_1}=e^{C_1}e^{kt}$: la constante multiplica, no suma.`],
    ],
  },
  {
    id: 'homogenea', modulo: 'm22', titulo: 'Ecuación con coeficientes homogéneos', finales: [['2024-08-02','3b'], ['2024-12-20','3a'], ['2024-12-20','3b'], ['2025-03-10','3b']],
    hipotesis: r`$M(x,y)\,dx+N(x,y)\,dy=0$ con $M$ y $N$ homogéneas del **mismo** grado $n$.`,
    tesis: r`Con la sustitución $x=uy$ la ecuación se transforma en una de variables separables.`,
    pasos: [
      r`Teorema 2: por definición $M(tx,ty)=t^nM(x,y)$; con $t=\frac1y$ queda $M(x,y)=y^nM\!\left(\frac xy,1\right)$. Igual $N(x,y)=y^nN\!\left(\frac xy,1\right)$.`,
      r`Se sustituye $x=uy$, $dx=u\,dy+y\,du$: $y^nM(u,1)\,(u\,dy+y\,du)+y^nN(u,1)\,dy=0$.`,
      r`Se divide por $y^n$ y se agrupa: $[u\,M(u,1)+N(u,1)]\,dy+y\,M(u,1)\,du=0$.`,
      r`Si $uM(u,1)+N(u,1)\neq0$, se separan las variables: $\frac{dy}{y}+\frac{M(u,1)}{u\,M(u,1)+N(u,1)}\,du=0$. Se integra y se vuelve con $u=\frac xy$.`,
    ],
    trampas: [
      [r`Con $x=uy$: $dx=u\,dy$.`, r`$x$ es un producto de dos variables: $dx=u\,dy+y\,du$.`],
      [r`Alcanza con que $M$ y $N$ sean homogéneas, aunque sean de grados distintos.`, r`Con grados distintos las potencias de $y$ no se cancelan al dividir y no se separan las variables.`],
    ],
  },
  {
    id: 'exacta', modulo: 'm22', titulo: 'Solución de una ecuación exacta',
    hipotesis: r`$M$ y $N$ tienen derivadas continuas en un rectángulo y $M_y=N_x$.`,
    tesis: r`Existe $F$ con $F_x=M$ y $F_y=N$, y la solución general de $M\,dx+N\,dy=0$ es $F(x,y)=C$.`,
    pasos: [
      r`Se busca $F$ con $F_x=M$: $F(x,y)=\int M(x,y)\,dx+g(y)$.`,
      r`Se deriva respecto de $y$ y se iguala a $N$: $g'(y)=N-\frac{\partial}{\partial y}\int M\,dx$.`,
      r`Esa expresión depende solo de $y$: su derivada respecto de $x$ es $N_x-M_y=0$ por hipótesis. Integrando se obtiene $g(y)$.`,
      r`Con esa $F$, $dF=F_x\,dx+F_y\,dy=M\,dx+N\,dy=0$ sobre las soluciones: $F(x,y)=C$.`,
    ],
    trampas: [
      [r`$F(x,y)=\int M\,dx+\int N\,dy$.`, r`Los términos que dependen de $x$ e $y$ quedan contados dos veces.`],
      [r`La constante de integrar $M$ respecto de $x$ es un número $c$.`, r`Al integrar respecto de $x$, todo lo que depende solo de $y$ es constante: la "constante" es una función $g(y)$.`],
    ],
  },
  {
    id: 'lineal', modulo: 'm23', titulo: 'Solución de la ecuación lineal', finales: [['2024-05-24','3b']],
    hipotesis: r`$y'+p(x)\,y=q(x)$, con $p$ y $q$ continuas.`,
    tesis: r`$y=e^{-\int p\,dx}\left[\int q\,e^{\int p\,dx}\,dx+C\right]$.`,
    pasos: [
      r`Se multiplica por $\mu(x)=e^{\int p\,dx}$, que cumple $\mu'=p\,\mu$: $\mu y'+p\mu y=\mu q$.`,
      r`El primer miembro es la derivada de un producto: $\mu y'+\mu'y=(\mu y)'$. Queda $(\mu y)'=\mu q$.`,
      r`Se integra respecto de $x$: $\mu y=\int\mu q\,dx+C$.`,
      r`Se divide por $\mu$: $y=e^{-\int p\,dx}\left[\int q\,e^{\int p\,dx}\,dx+C\right]$.`,
    ],
    trampas: [
      [r`El factor integrante es $\mu=e^{\int q\,dx}$.`, r`Tiene que cumplir $\mu'=p\,\mu$ para armar la derivada del producto: va con $p$.`],
      [r`Se integra: $\mu y=\int\mu q\,dx$, sin constante, porque ya está en $\mu$.`, r`Sin la $C$ se pierde la solución general; la constante de $\mu$ se puede tomar cero, la de este paso no.`],
    ],
  },
  {
    id: 'bernoulli', modulo: 'm23', titulo: 'Ecuación de Bernoulli', finales: [['2024-07-26','3b']],
    hipotesis: r`$y'+p(x)\,y=q(x)\,y^n$, con $n\neq0$ y $n\neq1$.`,
    tesis: r`Con $z=y^{1-n}$ queda la lineal $z'+(1-n)\,p\,z=(1-n)\,q$.`,
    pasos: [
      r`Se divide por $y^n$: $y^{-n}y'+p\,y^{1-n}=q$.`,
      r`Con $z=y^{1-n}$, por la regla de la cadena $z'=(1-n)\,y^{-n}y'$, así que $y^{-n}y'=\frac{z'}{1-n}$.`,
      r`Se reemplaza: $\frac{z'}{1-n}+p\,z=q$.`,
      r`Multiplicando por $1-n$: $z'+(1-n)\,p\,z=(1-n)\,q$, lineal en $z$.`,
    ],
    trampas: [
      [r`Con $z=y^{1-n}$: $z'=(1-n)\,y^{-n}$.`, r`Falta el factor $y'$ de la regla de la cadena: $y$ depende de $x$.`],
      [r`Para $n=1$ también hace falta la sustitución.`, r`Con $n=1$ queda $y'+(p-q)y=0$, que ya es lineal (y separable). Es el verdadero o falso del final del 26 de julio de 2024.`],
    ],
  },
  {
    id: 'factor-integrante-y', modulo: 'm23', titulo: 'Factor integrante que depende solo de y', finales: [['xx-11-25','3b']],
    hipotesis: r`$M\,dx+N\,dy=0$ no es exacta, con $M$ y $N$ de derivadas continuas y $M\neq0$.`,
    tesis: r`Si $\frac{N_x-M_y}{M}=g(y)$ depende solo de $y$, $\mu(y)=e^{\int g(y)\,dy}$ es un factor integrante.`,
    pasos: [
      r`Se busca $\mu(y)$ tal que $\mu M\,dx+\mu N\,dy=0$ sea exacta: $\frac{\partial(\mu M)}{\partial y}=\frac{\partial(\mu N)}{\partial x}$.`,
      r`Como $\mu$ depende solo de $y$: $\mu'M+\mu M_y=\mu N_x$.`,
      r`Se despeja: $\frac{\mu'}{\mu}=\frac{N_x-M_y}{M}$.`,
      r`El primer miembro depende solo de $y$, así que el segundo también tiene que hacerlo: esa es la **condición de existencia**.`,
      r`Integrando respecto de $y$: $\ln\mu=\int g(y)\,dy$, es decir $\mu(y)=e^{\int g(y)\,dy}$.`,
    ],
    trampas: [
      [r`$\frac{\partial(\mu N)}{\partial x}=\mu'N+\mu N_x$.`, r`$\mu$ depende solo de $y$: su derivada respecto de $x$ es cero.`],
      [r`$\frac{\mu'}{\mu}=\frac{M_y-N_x}{N}$.`, r`Esa es la condición del factor que depende solo de $x$, no de $y$.`],
    ],
  },
];

export const demostracionesDe = (modulo) => DEMOSTRACIONES.filter((d) => d.modulo === modulo);

// Grupo de cada bloque verdadero, en el orden correcto: [0, 1, 1, 2] si el paso 1 tiene dos bloques intercambiables.
export const gruposEsperados = (d) => d.pasos.flatMap((p, g) => (Array.isArray(p) ? p.map(() => g) : [g]));

// Corrige un armado: lista de grupos colocados (-1 = trampa). Dos bloques del mismo grupo se pueden permutar.
export function corregir(d, armado) {
  const esperado = gruposEsperados(d);
  const estados = armado.map((g, i) => (g < 0 ? 'trampa' : g === esperado[i] ? 'bien' : 'lugar'));
  const faltan = esperado.length - armado.filter((g) => g >= 0).length;
  return { estados, faltan, completo: !faltan && estados.every((e) => e === 'bien') };
}
