const stats = [
  { id: 1, name: 'Movies ive seen this year', value: '59' },
  { id: 2, name: 'Approximate Hours Watched', value: '1,202' },
  { id: 3, name: 'Average Rating', value: '7/10' },
]

export default function Example() {
  return (
    <div className="bg-white py-12">
      <div className="mx-auto max-w-4xl px-6">
        <dl className="grid grid-cols-1 gap-x-12 gap-y-10 text-center md:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.id} className="flex flex-col items-center gap-y-2">
              <dd className="order-first text-3xl font-semibold tracking-tight text-gray-900 whitespace-nowrap">
                {stat.value}
              </dd>
              <dt className="text-sm text-gray-600">{stat.name}</dt>
            </div>
          ))}
        </dl>
      </div>
    </div>
  )
}
