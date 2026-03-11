const SkeletonLoader = ({ type = 'card', count = 1 }) => {
  const CardSkeleton = () => (
    <div className="card p-5 space-y-4">
      <div className="flex items-center gap-3">
        <div className="skeleton w-10 h-10 rounded-xl" />
        <div className="flex-1 space-y-2">
          <div className="skeleton h-4 w-3/4" />
          <div className="skeleton h-3 w-1/2" />
        </div>
      </div>
      <div className="skeleton h-3 w-full" />
      <div className="skeleton h-3 w-5/6" />
      <div className="skeleton h-3 w-4/6" />
      <div className="flex gap-2 mt-2">
        <div className="skeleton h-6 w-16 rounded-full" />
        <div className="skeleton h-6 w-20 rounded-full" />
      </div>
    </div>
  );

  const LessonSkeleton = () => (
    <div className="space-y-6">
      <div className="skeleton h-8 w-2/3" />
      <div className="skeleton h-4 w-full" />
      <div className="skeleton h-4 w-5/6" />
      <div className="skeleton h-4 w-4/5" />
      <div className="mt-6 space-y-3">
        {[1, 2, 3, 4].map(i => (
          <div key={i} className="flex gap-3">
            <div className="skeleton w-4 h-4 mt-1 rounded-full shrink-0" />
            <div className="skeleton h-4 flex-1" />
          </div>
        ))}
      </div>
    </div>
  );

  const TableRowSkeleton = () => (
    <div className="flex items-center gap-4 p-4 border-b border-gray-100 dark:border-gray-800">
      <div className="skeleton w-8 h-8 rounded-full" />
      <div className="flex-1 space-y-2">
        <div className="skeleton h-4 w-1/3" />
        <div className="skeleton h-3 w-1/4" />
      </div>
      <div className="skeleton h-4 w-16" />
    </div>
  );

  const skeletons = {
    card: CardSkeleton,
    lesson: LessonSkeleton,
    tableRow: TableRowSkeleton,
  };

  const SkeletonComponent = skeletons[type] || CardSkeleton;

  return (
    <div className={type === 'card' ? 'grid gap-4 sm:grid-cols-2 lg:grid-cols-3' : 'space-y-4'}>
      {Array.from({ length: count }, (_, i) => (
        <SkeletonComponent key={i} />
      ))}
    </div>
  );
};

export default SkeletonLoader;
