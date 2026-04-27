import { useSelector, useDispatch } from 'react-redux';
import { updateNodeData, setNodes, setEdges, setIsRunning, setGraph } from '../store/workflowSlice';

export const useWorkflow = () => {
  const dispatch = useDispatch();
  const { nodes, edges, nodeTypes, isRunning, lastLoaded } = useSelector((state) => state.workflow);

  const updateData = (id, key, value) => {
    dispatch(updateNodeData({ id, key, value }));
  };

  const syncGraph = (newNodes, newEdges) => {
    dispatch(setGraph({ nodes: newNodes, edges: newEdges }));
  };
  
  const setRunningState = (status) => {
      dispatch(setIsRunning(status));
  };

  return { nodes, edges, nodeTypes, isRunning, updateData, syncGraph, setRunningState };
};
