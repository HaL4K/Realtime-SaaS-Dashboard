import RequireRole from "../RequireRole";

function Sidebar() {
  return (
    <aside className='w-64 border-r bg-card p-4 flex flex-col gap-4'>
      <h2 className='font-semibold text-lg'>Workflow</h2>

      <RequireRole role='admin'>
        <button className='mt-2 rounded-md bg-primary px-3 py-2 text-sm text-primary-foreground hover:opacity-90'>
          + Add column
        </button>
      </RequireRole>
    </aside>
  );
}

export default Sidebar;
