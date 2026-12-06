<?php

// File: src/Ids.php
// Map: next() -> a page-unique id ("oc-command-1", "oc-command-2" …) for a component without an id attribute -> flush()
// 0.18.1: the same markup on every render of the page (a counter in render order instead of uniqid()), and two components
// of the same kind on one page never share an id. Inside a Livewire component the id carries that component's wire:id
// and counts per component ("oc-command-<wire id>-1"), so it stays the same when Livewire renders only that component
// again. The counters start again for every request (the service provider calls flush(), also under Octane).
// A component that is rendered on its own (outside a page render) should still get its own id attribute.

declare(strict_types=1);

namespace Omniacss\Laravel;

final class Ids
{
    /** @var array<string, int> */
    private static array $counters = [];

    /** The next id for this prefix in this request: "<prefix>-1", "<prefix>-2" …, or "<prefix>-<wire id>-1" in Livewire. */
    public static function next(string $prefix): string
    {
        $scope = self::livewireId();
        $key = $prefix."\0".$scope;
        self::$counters[$key] = (self::$counters[$key] ?? 0) + 1;

        return $prefix.'-'.($scope !== '' ? $scope.'-' : '').self::$counters[$key];
    }

    /** Start counting again (a new request, also in a long-running worker, or a test). */
    public static function flush(): void
    {
        self::$counters = [];
    }

    /** The id of the Livewire component that is rendering now, or "" (no Livewire, or not inside a component). */
    private static function livewireId(): string
    {
        if (! class_exists(\Livewire\Livewire::class)) {
            return '';
        }
        try {
            $component = \Livewire\Livewire::current();
        } catch (\Throwable) {
            return '';
        }
        $id = is_object($component) && method_exists($component, 'getId') ? $component->getId() : '';

        return is_string($id) ? preg_replace('/[^A-Za-z0-9_-]/', '', $id) ?? '' : '';
    }
}
