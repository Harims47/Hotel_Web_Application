import React, { useState, useRef, useEffect } from 'react';
import { useRestaurantStore } from '../store/restaurantStore';
import { FloorConfig, TableConfig } from '../types/setup';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { toast } from 'sonner';
import { 
  Plus, 
  Trash2, 
  Copy, 
  Grid, 
  Maximize2, 
  Minimize2, 
  Move, 
  Edit3, 
  Users, 
  X,
  RefreshCw,
  LogIn,
  Sofa,
  Droplets,
  Coins,
  Flame
} from 'lucide-react';

export const FloorTablesTab: React.FC = () => {
  const floors = useRestaurantStore((state) => state.floors);
  const tablesMap = useRestaurantStore((state) => state.tables);
  
  const addFloor = useRestaurantStore((state) => state.addFloor);
  const updateFloor = useRestaurantStore((state) => state.updateFloor);
  const deleteFloor = useRestaurantStore((state) => state.deleteFloor);
  
  const addTable = useRestaurantStore((state) => state.addTable);
  const updateTable = useRestaurantStore((state) => state.updateTable);
  const deleteTable = useRestaurantStore((state) => state.deleteTable);
  const updateTablesList = useRestaurantStore((state) => state.updateTablesList);

  const [activeFloorId, setActiveFloorId] = useState<string>('');

  // Auto-select first floor on load
  useEffect(() => {
    if (floors.length > 0 && !activeFloorId) {
      setActiveFloorId(floors[0].id);
    }
  }, [floors, activeFloorId]);

  const activeFloor = floors.find((f) => f.id === activeFloorId);
  const floorTables = activeFloorId ? tablesMap[activeFloorId] || [] : [];

  // Floor CRUD states
  const [isFloorModalOpen, setIsFloorModalOpen] = useState(false);
  const [newFloorName, setNewFloorName] = useState('');
  const [editingFloor, setEditingFloor] = useState<FloorConfig | null>(null);

  // Table Setup states
  const [selectedTable, setSelectedTable] = useState<TableConfig | null>(null);
  
  // Canvas configuration states
  const [zoom, setZoom] = useState(1);
  const [panX, setPanX] = useState(0);
  const [panY, setPanY] = useState(0);
  const [snapToGrid, setSnapToGrid] = useState(true);
  const [isPanningMode, setIsPanningMode] = useState(false);

  // Dragging states
  const [draggingTableId, setDraggingTableId] = useState<string | null>(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isCanvasPanning, setIsCanvasPanning] = useState(false);
  const [panStart, setPanStart] = useState({ x: 0, y: 0 });

  const canvasRef = useRef<HTMLDivElement>(null);

  // Handle Add Floor
  const handleFloorSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFloorName.trim()) return;

    if (editingFloor) {
      updateFloor(editingFloor.id, newFloorName.trim());
      toast.success('Floor name updated');
    } else {
      const nextId = `floor-${Math.random().toString(36).substr(2, 9)}`;
      addFloor({ id: nextId, name: newFloorName.trim() });
      setActiveFloorId(nextId);
      toast.success('Floor layout created');
    }
    setIsFloorModalOpen(false);
    setNewFloorName('');
  };

  const handleFloorDelete = (id: string, name: string) => {
    if (floors.length <= 1) {
      toast.error('At least one floor layout is required');
      return;
    }
    if (window.confirm(`Are you sure you want to delete ${name} and all its tables?`)) {
      deleteFloor(id);
      setActiveFloorId(floors.find((f) => f.id !== id)?.id || '');
      toast.success('Floor layout removed');
    }
  };

  // Add Table to active floor
  const handleAddNewTable = () => {
    if (!activeFloorId) return;
    
    // Auto increment table numbers
    const existingNumbers = floorTables.map((t) => {
      const match = t.number.match(/\d+/);
      return match ? parseInt(match[0]) : 0;
    });
    const nextNum = existingNumbers.length > 0 ? Math.max(...existingNumbers) + 1 : 1;
    
    const newTable: TableConfig = {
      id: `t-${Math.random().toString(36).substr(2, 9)}`,
      number: `Table ${nextNum}`,
      capacity: 4,
      shape: 'rectangle',
      status: 'available',
      x: 100 - panX,
      y: 100 - panY,
    };

    addTable(activeFloorId, newTable);
    setSelectedTable(newTable);
    toast.success(`${newTable.number} added to layout`);
  };

  // Update selected table props
  const handleTablePropChange = (field: keyof TableConfig, val: any) => {
    if (!selectedTable || !activeFloorId) return;
    
    const updated = { ...selectedTable, [field]: val };
    setSelectedTable(updated);
    updateTable(activeFloorId, selectedTable.id, updated);
  };

  // Duplicate Selected Table
  const handleDuplicateTable = () => {
    if (!selectedTable || !activeFloorId) return;

    const newTable: TableConfig = {
      ...selectedTable,
      id: `t-${Math.random().toString(36).substr(2, 9)}`,
      number: `${selectedTable.number} (Copy)`,
      x: selectedTable.x + 30,
      y: selectedTable.y + 30,
    };

    addTable(activeFloorId, newTable);
    setSelectedTable(newTable);
    toast.success(`Duplicated to ${newTable.number}`);
  };

  // Delete Selected Table
  const handleDeleteTable = () => {
    if (!selectedTable || !activeFloorId) return;

    deleteTable(activeFloorId, selectedTable.id);
    toast.info(`${selectedTable.number} removed from floor layout`);
    setSelectedTable(null);
  };

  // Drag and drop mechanics
  const handleTableMouseDown = (e: React.MouseEvent, table: TableConfig) => {
    if (isPanningMode) return;
    e.stopPropagation();
    setSelectedTable(table);
    setDraggingTableId(table.id);
    
    // Track cursor offset relative to table top-left
    setDragOffset({
      x: e.clientX / zoom - table.x,
      y: e.clientY / zoom - table.y,
    });
  };

  const handleCanvasMouseDown = (e: React.MouseEvent) => {
    if (isPanningMode || e.button === 1 || e.shiftKey) {
      setIsCanvasPanning(true);
      setPanStart({
        x: e.clientX - panX,
        y: e.clientY - panY,
      });
      e.preventDefault();
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (draggingTableId && activeFloorId) {
      // Calculate coordinates scaled by zoom
      let nextX = e.clientX / zoom - dragOffset.x;
      let nextY = e.clientY / zoom - dragOffset.y;

      // Restrict to canvas bounds
      nextX = Math.max(0, Math.min(nextX, 800));
      nextY = Math.max(0, Math.min(nextY, 500));

      // Snap to Grid (15px coordinates aligner)
      if (snapToGrid) {
        nextX = Math.round(nextX / 15) * 15;
        nextY = Math.round(nextY / 15) * 15;
      }

      updateTable(activeFloorId, draggingTableId, { x: nextX, y: nextY });
      
      if (selectedTable && selectedTable.id === draggingTableId) {
        setSelectedTable((prev) => prev ? { ...prev, x: nextX, y: nextY } : null);
      }
    } else if (isCanvasPanning) {
      const nextPanX = e.clientX - panStart.x;
      const nextPanY = e.clientY - panStart.y;
      setPanX(nextPanX);
      setPanY(nextPanY);
    }
  };

  const handleMouseUp = () => {
    setDraggingTableId(null);
    setIsCanvasPanning(false);
  };

  const handleResetCanvas = () => {
    setZoom(1);
    setPanX(0);
    setPanY(0);
    toast.info('Layout designer coordinates reset');
  };

  const getTableStatusStyle = (status: TableConfig['status']) => {
    switch (status) {
      case 'available':
        return 'border-success bg-success/10 text-success-dark hover:bg-success/15';
      case 'occupied':
        return 'border-danger bg-danger/10 text-danger-dark hover:bg-danger/15';
      case 'reserved':
        return 'border-secondary bg-secondary/10 text-secondary-dark hover:bg-secondary/15';
      case 'cleaning':
        return 'border-blue-500 bg-blue-500/10 text-blue-600 hover:bg-blue-500/15';
      default:
        return 'border-primary/10 bg-white text-textColor';
    }
  };

  return (
    <div className="flex flex-col gap-5 select-none animate-fadeIn h-full">
      {/* Floor navigation tabs and actions */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-primary/5 pb-4">
        <div className="flex flex-wrap items-center gap-1.5">
          {floors.map((f) => (
            <div key={f.id} className="flex items-center gap-1 bg-brandBg/30 rounded-xl px-2 py-1 border border-primary/5">
              <button
                onClick={() => {
                  setActiveFloorId(f.id);
                  setSelectedTable(null);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  activeFloorId === f.id
                    ? 'bg-white text-primary shadow-sm border border-primary/10'
                    : 'text-textColor-muted hover:text-primary'
                }`}
              >
                {f.name}
              </button>
              {activeFloorId === f.id && (
                <div className="flex gap-0.5">
                  <button
                    onClick={() => {
                      setEditingFloor(f);
                      setNewFloorName(f.name);
                      setIsFloorModalOpen(true);
                    }}
                    className="p-1 text-textColor-light hover:text-primary transition-colors"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleFloorDelete(f.id, f.name)}
                    className="p-1 text-textColor-light hover:text-danger transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          ))}
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              setEditingFloor(null);
              setNewFloorName('');
              setIsFloorModalOpen(true);
            }}
            className="rounded-xl h-9 text-xs"
            leftIcon={<Plus className="w-3.5 h-3.5" />}
          >
            Add Floor
          </Button>
        </div>

        {/* Builder Canvas Controls Toolbar */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Zoom controls */}
          <div className="flex items-center border border-primary/10 rounded-xl p-1 bg-white shadow-sm">
            <button
              onClick={() => setZoom(Math.max(0.5, zoom - 0.1))}
              className="p-1.5 text-textColor-muted hover:text-primary rounded-lg transition-colors"
              title="Zoom Out"
            >
              <Minimize2 className="w-3.5 h-3.5" />
            </button>
            <span className="text-[10px] font-extrabold text-textColor-muted px-2 select-none w-12 text-center">
              {Math.round(zoom * 100)}%
            </span>
            <button
              onClick={() => setZoom(Math.min(1.5, zoom + 0.1))}
              className="p-1.5 text-textColor-muted hover:text-primary rounded-lg transition-colors"
              title="Zoom In"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Snap configuration checkbox */}
          <button
            onClick={() => setSnapToGrid(!snapToGrid)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border transition-colors ${
              snapToGrid
                ? 'border-primary bg-primary/5 text-primary shadow-sm'
                : 'border-primary/10 bg-white text-textColor-muted'
            }`}
          >
            <Grid className="w-3.5 h-3.5" />
            <span>Snap: 15px</span>
          </button>

          {/* Pan Toggle */}
          <button
            onClick={() => setIsPanningMode(!isPanningMode)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border transition-colors ${
              isPanningMode
                ? 'border-primary bg-primary/5 text-primary shadow-sm'
                : 'border-primary/10 bg-white text-textColor-muted'
            }`}
          >
            <Move className="w-3.5 h-3.5" />
            <span>Drag-To-Pan</span>
          </button>

          {/* Canvas Recenter */}
          <button
            onClick={handleResetCanvas}
            className="p-2 border border-primary/10 rounded-xl bg-white hover:bg-primary/5 text-textColor-muted"
            title="Reset View"
          >
            <RefreshCw className="w-4 h-4" />
          </button>

          <Button
            size="sm"
            onClick={handleAddNewTable}
            disabled={!activeFloorId}
            className="rounded-xl h-10 bg-primary text-white hover:bg-primary-dark"
            leftIcon={<Plus className="w-4 h-4" />}
          >
            Add Table
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
        {/* Interactive Grid Canvas (3/4 column) */}
        <div className="lg:col-span-3 flex flex-col gap-1.5">
          <div className="bg-brandBg/20 text-[10px] text-textColor-muted font-bold px-3 py-1.5 rounded-xl border border-primary/5 flex justify-between">
            <span>Canvas Viewport: Left-click and Drag table to reposition. {isPanningMode ? 'Panning Active.' : 'Shift+Drag to pan.'}</span>
            <span>Dimensions: 800 x 500 px</span>
          </div>

          <div
            ref={canvasRef}
            onMouseDown={handleCanvasMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            className={`w-full h-[520px] rounded-2xl border border-primary/10 bg-white overflow-hidden relative shadow-premium select-none ${
              isPanningMode || isCanvasPanning ? 'cursor-grab active:cursor-grabbing' : 'cursor-default'
            }`}
            style={{
              backgroundImage: 'radial-gradient(circle, #e2e8f0 1.5px, transparent 1.5px)',
              backgroundSize: '15px 15px',
            }}
          >
            {/* Movable Scaled Inner Container */}
            <div
              className="absolute inset-0 transition-transform duration-75 origin-top-left"
              style={{
                transform: `translate(${panX}px, ${panY}px) scale(${zoom})`,
                width: '800px',
                height: '500px',
              }}
            >
              {floorTables.map((t) => {
                const isSelected = selectedTable?.id === t.id;
                const isRound = t.shape === 'round';

                const renderObjectContent = () => {
                  switch (t.shape) {
                    case 'entrance':
                      return (
                        <div className="flex flex-col items-center justify-center select-none">
                          <LogIn className="w-5.5 h-5.5 text-textColor-muted" />
                          <span className="text-[8px] font-extrabold uppercase mt-1 text-textColor">Entrance</span>
                        </div>
                      );
                    case 'waiting':
                      return (
                        <div className="flex flex-col items-center justify-center select-none">
                          <Sofa className="w-5.5 h-5.5 text-textColor-muted" />
                          <span className="text-[8px] font-extrabold uppercase mt-1 text-textColor">Waiting</span>
                        </div>
                      );
                    case 'wash':
                      return (
                        <div className="flex flex-col items-center justify-center select-none">
                          <Droplets className="w-5.5 h-5.5 text-blue-500 animate-pulse" />
                          <span className="text-[8px] font-extrabold uppercase mt-1 text-textColor">Wash Area</span>
                        </div>
                      );
                    case 'cash':
                      return (
                        <div className="flex flex-col items-center justify-center select-none">
                          <Coins className="w-5.5 h-5.5 text-primary" />
                          <span className="text-[8px] font-extrabold uppercase mt-1 text-textColor">Cashier</span>
                        </div>
                      );
                    case 'kitchen':
                      return (
                        <div className="flex flex-col items-center justify-center select-none">
                          <Flame className="w-5.5 h-5.5 text-orange-500 animate-pulse" />
                          <span className="text-[8px] font-extrabold uppercase mt-1 text-textColor">Kitchen</span>
                        </div>
                      );
                    default:
                      return (
                        <>
                          <span className="text-[10px] font-extrabold block truncate px-1 text-textColor">{t.number}</span>
                          <div className="flex items-center gap-0.5 text-[8px] font-bold mt-1 bg-white/70 px-1.5 py-0.5 rounded-full border border-primary/5 select-none">
                            <Users className="w-2.5 h-2.5 shrink-0" />
                            <span>{t.capacity}</span>
                          </div>
                        </>
                      );
                  }
                };

                return (
                  <div
                    key={t.id}
                    onMouseDown={(e) => handleTableMouseDown(e, t)}
                    className={`absolute border-2 flex flex-col items-center justify-center cursor-move text-center transition-shadow select-none ${getTableStatusStyle(
                      t.status
                    )} ${isRound ? 'rounded-full' : 'rounded-2xl'} ${
                      isSelected ? 'ring-2 ring-primary ring-offset-2 shadow-lg z-20 font-bold' : 'shadow-sm z-10'
                    }`}
                    style={{
                      left: `${t.x}px`,
                      top: `${t.y}px`,
                      width: isRound ? '75px' : '90px',
                      height: '75px',
                    }}
                  >
                    {renderObjectContent()}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Selected Table Setup Editor (1/4 column) */}
        <div className="bg-white p-5 rounded-2xl border border-primary/10 shadow-premium flex flex-col gap-4">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-textColor-muted">
            Table Architect
          </span>

          {selectedTable ? (
            <div className="flex flex-col gap-4 animate-fadeIn">
              <Input
                label="Table Label / Number"
                value={selectedTable.number}
                onChange={(e) => handleTablePropChange('number', e.target.value)}
                placeholder="e.g. Table 1"
              />

              <Input
                label="Seating Capacity"
                type="number"
                value={selectedTable.capacity.toString()}
                onChange={(e) => handleTablePropChange('capacity', parseInt(e.target.value) || 2)}
                placeholder="e.g. 4"
              />

              {/* Shape/Object Type Selector */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] font-extrabold uppercase tracking-wider text-textColor-muted">
                  Object Type & Geometry
                </label>
                <div className="grid grid-cols-2 gap-1.5">
                  {[
                    { id: 'rectangle', label: 'Rectangle Table' },
                    { id: 'round', label: 'Round Table' },
                    { id: 'entrance', label: 'Entrance Gate' },
                    { id: 'waiting', label: 'Waiting Lounge' },
                    { id: 'wash', label: 'Wash Area' },
                    { id: 'cash', label: 'Cash Counter' },
                    { id: 'kitchen', label: 'Kitchen Hatch' },
                  ].map((sh) => (
                    <button
                      key={sh.id}
                      onClick={() => handleTablePropChange('shape', sh.id)}
                      className={`py-1.5 px-1 text-[9px] font-extrabold rounded-lg border transition-all ${
                        selectedTable.shape === sh.id
                          ? 'border-primary bg-primary/5 text-primary shadow-sm'
                          : 'border-primary/10 bg-white text-textColor-muted hover:bg-primary/5'
                      }`}
                    >
                      {sh.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Status color coded selector */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] font-extrabold uppercase tracking-wider text-textColor-muted">
                  Initial Status Code
                </label>
                <div className="grid grid-cols-2 gap-1.5">
                  {(['available', 'occupied', 'reserved', 'cleaning'] as const).map((s) => (
                    <button
                      key={s}
                      onClick={() => handleTablePropChange('status', s)}
                      className={`py-1.5 text-[9px] uppercase font-extrabold rounded-lg border transition-all ${
                        selectedTable.status === s
                          ? 'border-primary bg-primary/5 text-primary shadow-sm'
                          : 'border-primary/10 bg-white text-textColor-muted'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 mt-3 select-none">
                <span className="text-[9px] font-extrabold text-textColor-light">Coord X: {selectedTable.x}px</span>
                <span className="text-[9px] font-extrabold text-textColor-light">Coord Y: {selectedTable.y}px</span>
              </div>

              {/* Toolbar */}
              <div className="flex flex-col gap-2 mt-4 pt-4 border-t border-primary/5">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleDuplicateTable}
                  className="rounded-xl h-10 w-full"
                  leftIcon={<Copy className="w-3.5 h-3.5" />}
                >
                  Duplicate Table
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleDeleteTable}
                  className="rounded-xl h-10 w-full border-danger/25 hover:bg-danger/5 text-danger"
                  leftIcon={<Trash2 className="w-3.5 h-3.5" />}
                >
                  Delete Table
                </Button>
              </div>
            </div>
          ) : (
            <div className="py-10 text-center flex flex-col items-center justify-center gap-2 border border-dashed border-primary/10 rounded-2xl bg-brandBg/5">
              <Users className="w-8 h-8 text-textColor-light/50" />
              <p className="text-[11px] text-textColor-muted font-bold leading-relaxed max-w-[150px]">
                Click on any table in the canvas designer to edit its coordinates, geometry, or duplicate parameters.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Floor Create/Edit Modal */}
      {isFloorModalOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-2xl border border-primary/10 shadow-premium w-full max-w-md overflow-hidden animate-scaleIn">
            <div className="flex justify-between items-center p-4 border-b border-primary/5">
              <h4 className="text-sm font-extrabold text-textColor">
                {editingFloor ? 'Rename Floor Layout' : 'Create Floor Layout'}
              </h4>
              <button onClick={() => setIsFloorModalOpen(false)} className="text-textColor-light hover:text-primary">
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleFloorSave} className="p-5 flex flex-col gap-4">
              <Input
                label="Floor Layout Label"
                value={newFloorName}
                onChange={(e) => setNewFloorName(e.target.value)}
                placeholder="e.g. Ground Floor, Family AC Hall"
                required
              />
              <div className="flex justify-end gap-3 pt-4 border-t border-primary/5">
                <Button type="button" variant="outline" onClick={() => setIsFloorModalOpen(false)} className="rounded-xl h-11">
                  Cancel
                </Button>
                <Button type="submit" className="rounded-xl h-11 bg-primary text-white hover:bg-primary-dark">
                  Save Floor
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
