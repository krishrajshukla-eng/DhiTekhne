package com.example

import com.example.data.catalog.AiHelperCatalog
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

/**
 * AI Helper ek guide/directory hai — ginati aur link sachhe rehne chahiye.
 * Ye test daave ko code se bandhta hai: 91 tool, naam alag-alag,
 * har link official https, keemat (free/paid) khali nahi.
 */
class AiHelperCatalogTest {

    @Test
    fun catalog_hasExactly91ToolsWithUniqueNames() {
        val agents = AiHelperCatalog.agents
        assertEquals(91, agents.size)
        assertEquals(agents.size, agents.map { it.name.lowercase() }.toSet().size)
    }

    @Test
    fun everyTool_hasHttpsOfficialUrlAndPricing() {
        assertTrue(AiHelperCatalog.agents.all { it.officialUrl.startsWith("https://") })
        assertTrue(AiHelperCatalog.agents.all { it.pricing.isNotBlank() })
        assertTrue(AiHelperCatalog.agents.all { it.bestFor.isNotBlank() && it.whenToUse.isNotBlank() })
    }

    @Test
    fun categories_areDerivedFromTools() {
        assertTrue(AiHelperCatalog.categories.isNotEmpty())
        assertTrue(AiHelperCatalog.agents.all { it.category in AiHelperCatalog.categories })
    }
}
