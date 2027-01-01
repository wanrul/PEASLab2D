/** Keep snap distances in screen pixels and accept a pointer near an empty slot. */
export function friendlyBlockDragger(B){
  class FriendlyStrategy extends B.dragging.BlockDragStrategy{
    getTargetBlock(){
      const block=super.getTargetBlock();
      if(block!==this.block&&!(block.getDragStrategy() instanceof FriendlyStrategy))block.setDragStrategy(new FriendlyStrategy(block));
      return block;
    }
    drag(location,event){
      this.pointer=null;
      if(Number.isFinite(event?.clientX)&&Number.isFinite(event?.clientY)){
        const matrix=this.workspace.getCanvas().getScreenCTM();
        if(matrix)this.pointer=new DOMPoint(event.clientX,event.clientY).matrixTransform(matrix.inverse());
      }
      super.drag(location,event);
    }
    getSearchRadius(){
      const radius=super.getSearchRadius();
      return Number.isFinite(radius)&&(this.block.outputConnection||this.block.previousConnection)?64/this.workspace.scale:radius;
    }
    getClosestCandidate(block,delta){
      this.pointerCandidate=null;
      const nearest=super.getClosestCandidate(block,delta);
      const local=block.outputConnection||block.previousConnection;
      if(local&&this.pointer){
        const probe=new B.utils.Coordinate(this.pointer.x-local.x,this.pointer.y-local.y);
        const {connection:neighbour,radius}=local.closest(48/this.workspace.scale,probe);
        if(neighbour){
          const occupied=neighbour.targetBlock();
          if(!occupied||occupied.isShadow()){
            this.pointerCandidate=neighbour;
            return {local,neighbour,distance:radius};
          }
          // Replacing an existing block still requires its actual connector nearby.
          if(!nearest||nearest.neighbour!==neighbour||nearest.distance>28/this.workspace.scale)return null;
        }
      }
      if(nearest?.neighbour.isConnected()&&!nearest.neighbour.targetBlock()?.isShadow()&&nearest.distance>28/this.workspace.scale)return null;
      return nearest;
    }
    currCandidateIsBetter(previous,delta,next){
      return this.pointerCandidate===next.neighbour?false:super.currCandidateIsBetter(previous,delta,next);
    }
  }
  return class extends B.dragging.Dragger{
    constructor(block){
      super(block);
      if(block instanceof B.BlockSvg&&!(block.getDragStrategy() instanceof FriendlyStrategy))block.setDragStrategy(new FriendlyStrategy(block));
    }
  };
}
