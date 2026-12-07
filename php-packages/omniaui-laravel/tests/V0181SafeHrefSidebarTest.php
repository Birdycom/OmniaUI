<?php

// File: tests/V0181SafeHrefSidebarTest.php
// Map: script hrefs on every level of sidebar-01 … sidebar-05 -> no href="#" without a link (button / span instead)
// -> the shared props (brand, groups, user, breadcrumbs) as an array or a string
// Regression (0.18.1): the free sidebar blocks wrote href straight from the brand, items, sub-items and breadcrumbs (a
// javascript: link ran on a click) and fell back to href="#" without one.

declare(strict_types=1);

namespace Omniacss\Laravel\Tests;

class V0181SafeHrefSidebarTest extends TestCase
{
    private const BAD = ['javascript:alert(1)', ' JaVaScRiPt:alert(1)', "\tjavascript:alert(1)", '&#106;avascript:alert(1)', 'vbscript:msgbox(1)', 'data:text/html,x'];

    private const SIDEBARS = ['sidebar-01', 'sidebar-02', 'sidebar-03', 'sidebar-04', 'sidebar-05'];

    /** The shared sidebar data with one href on every level (null leaves the href out). */
    private function data(?string $href): array
    {
        $h = $href === null ? [] : ['href' => $href];

        return [
            'brand' => ['title' => 'Company 1', 'sub' => 'Plan 1'] + $h,
            'user' => ['name' => 'Customer 1', 'email' => 'info@company1.example'] + $h,
            'groups' => [['label' => 'Group 1', 'items' => [
                ['label' => 'Item 1', 'icon' => 'mdi:home-outline', 'current' => true] + $h,
                ['label' => 'Folder 1', 'open' => true, 'items' => [['label' => 'Sub 1', 'current' => true] + $h, ['label' => 'Sub 2'] + $h]] + $h,
            ]]],
            'breadcrumbs' => [['label' => 'Home'] + $h, ['label' => 'Page 1'] + $h, ['label' => 'Page 2']],
        ];
    }

    private function renderSidebar(string $block, ?string $href): string
    {
        return $this->render('<x-oc::block.'.$block.' :brand="$brand" :user="$user" :groups="$groups" :breadcrumbs="$breadcrumbs" />', $this->data($href));
    }

    public function test_no_script_href_on_any_level(): void
    {
        foreach (self::SIDEBARS as $block) {
            foreach (self::BAD as $bad) {
                $html = $this->renderSidebar($block, $bad);
                foreach (['javascript:', 'avascript:', 'vbscript:', 'data:text'] as $needle) {
                    $this->assertFalse(stripos($html, $needle), "{$block} with {$bad}: \"{$needle}\" in the output");
                }
                $this->assertStringNotContainsString('href="#"', $html, "{$block} with {$bad}");
                $this->assertStringNotContainsString('href=""', $html, "{$block} with {$bad}");
            }
        }
    }

    public function test_without_href_items_are_buttons_and_the_brand_a_span(): void
    {
        foreach (self::SIDEBARS as $block) {
            $html = $this->renderSidebar($block, null);
            $this->assertStringNotContainsString('href=', $html, $block);
            $this->assertElement($html, 'span', 'oc-sidebar-menu-button oc-sidebar-menu-button--lg');
            $this->assertElement($html, 'button', 'oc-sidebar-menu-button', ['type' => 'button', 'aria-current' => 'page'], 'Item 1');
            $this->assertElement($html, 'button', 'oc-sidebar-menu-button', ['type' => 'button', 'aria-current' => 'page'], 'Sub 1');
            $this->assertStringContainsString('<li class="oc-breadcrumb-item" aria-current="page">Page 2</li>', $html, $block);
        }
    }

    public function test_safe_links_stay_links(): void
    {
        foreach (self::SIDEBARS as $block) {
            $html = $this->renderSidebar($block, '/page-1');
            $this->assertElement($html, 'a', 'oc-sidebar-menu-button oc-sidebar-menu-button--lg', ['href' => '/page-1']);
            $this->assertElement($html, 'a', 'oc-sidebar-menu-button', ['href' => '/page-1', 'aria-current' => 'page'], 'Item 1');
            $this->assertElement($html, 'a', 'oc-sidebar-menu-button', ['href' => '/page-1'], 'Sub 2');
            $this->assertStringContainsString('<li class="oc-breadcrumb-item"><a href="/page-1">Home</a></li>', $html, $block);
        }
    }

    public function test_shared_props_as_array_or_string(): void
    {
        foreach (self::SIDEBARS as $block) {
            $html = $this->renderSidebar($block, '/page-1');
            $this->assertStringNotContainsString('brand=', $html, $block);
            $this->assertStringNotContainsString('groups=', $html, $block);
            $html = $this->render('<x-oc::block.'.$block.' brand="Company 1" user="Customer 1" groups="Group 1" />');
            $this->assertStringNotContainsString('brand=', $html, $block);
            $this->assertStringNotContainsString('groups=', $html, $block);
        }
    }
}
