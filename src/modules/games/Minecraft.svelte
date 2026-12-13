<script>
	import { onMount } from "svelte";
  import * as three from "three"
	import { cubeMapNode } from "three/src/nodes/utils/CubeMapNode.js";

  onMount(() => {
    const escena = new three.Scene()
    const camara = new three.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)

    const render = new three.WebGLRenderer()
    render.setSize(window.innerWidth, window.innerHeight)
    document.body.appendChild(render.domElement)

    const geometria = new three.BoxGeometry(1,1,1)
    const material = new three.MeshBasicMaterial({color: 0x00ff00})
    const cubes = Array(10).fill(0).map(() => 
      new three.Mesh(geometria, material)
    )

    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        cubes[i + (j * 3)].position.x = j -1
        cubes[i + (j * 3)].position.z = i -1
        
      }
      
    }

    cubes[9].position.y = 1
    cubes[9].material = new three.MeshBasicMaterial({color: 0xff0000})


    escena.add(...cubes)

    camara.position.x = 3
    camara.position.y = 5
    camara.position.z = 3
    camara.lookAt(cubes[4].position)

    function animate() {
      render.render(escena,camara)
    }

    render.setAnimationLoop(animate)
  })
  
</script>