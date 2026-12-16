// The seat and the paper are one pick target. The park tree ensures that
// the same 08 prop library used for the bench is loaded before entry.
G.PropLib.register('00-tutorial','post-bench',{
  name:'초록 벤치의 운행표',room:'정류장',kind:'floor',size:[1.8,.85,.57],
  build(){
    const g=new THREE.Group();
    const strip=(w,h,d,x,y,z,color,tilt=0)=>{
      const mesh=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshLambertMaterial({color}));
      mesh.position.set(x,y,z);mesh.rotation.z=tilt;g.add(mesh);
    };
    strip(.29,.004,.19,0,.002,0,0xc4a77b);
    strip(.282,.003,.184,.003,.006,0,0xffedba);
    strip(.126,.002,.185,-.078,.013,.002,0xffdfa0,-.075);
    strip(.013,.001,.184,.058,.008,0,0x9a4929);
    strip(.004,.001,.184,.075,.008,0,0x995e35);
    const seat=G.PropLib.build('08-yaneura:kouen-bench');
    g.name='folded-schedule';g.position.set(.44,.446,0);g.rotation.y=Math.PI/15;
    seat.add(g);
    return seat;
  }
});
