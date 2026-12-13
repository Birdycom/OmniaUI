<?php

// File: tests/V0190AgentAttributesTest.php
// Map: x-oc::button / x-oc::input / x-oc::label with data-agent-* attributes -> the attributes reach the element unchanged
// The agent bridge (agent.js, 0.19.0) reads data-agent, data-agent-id, data-agent-confirm, data-agent-secret and
// data-agent-hidden from the markup; Blade components must pass them on.

declare(strict_types=1);

namespace Omniacss\Laravel\Tests;

class V0190AgentAttributesTest extends TestCase
{
    public function test_data_agent_attributes_pass_through(): void
    {
        $html = $this->render('<form data-agent><x-oc::input id="email" name="email" data-agent-id="email" data-agent-secret /><x-oc::button type="button" data-agent-id="delete" data-agent-confirm="Delete Company 1?">Delete</x-oc::button><x-oc::label for="email" data-agent-hidden>Email</x-oc::label></form>');
        $this->assertMatchesRegularExpression('/<input[^>]*data-agent-id="email"[^>]*>/', $html);
        $this->assertMatchesRegularExpression('/<input[^>]*data-agent-secret[^>]*>/', $html);
        $this->assertMatchesRegularExpression('/<button[^>]*data-agent-id="delete"[^>]*data-agent-confirm="Delete Company 1\?"[^>]*>|<button[^>]*data-agent-confirm="Delete Company 1\?"[^>]*data-agent-id="delete"[^>]*>/', $html);
        $this->assertMatchesRegularExpression('/<label[^>]*data-agent-hidden[^>]*>/', $html);
    }
}
