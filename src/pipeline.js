export function getStageState(stageIndex, activeStage, completedStages) {
  if (completedStages.includes(stageIndex)) return 'complete'
  if (stageIndex === activeStage) return 'running'
  return 'pending'
}