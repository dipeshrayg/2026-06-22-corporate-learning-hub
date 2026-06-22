document.addEventListener('DOMContentLoaded', () => {
    const userManagementButton = document.getElementById('user-management-btn');
    const progressTrackingButton = document.getElementById('progress-tracking-btn');
    const reportingButton = document.getElementById('reporting-btn');
    const recommendationsButton = document.getElementById('recommendations-btn');
    const instructionsButton = document.getElementById('instructions-btn');

    const userManagementPanel = document.getElementById('user-management-panel');
    const progressTrackingPanel = document.getElementById('progress-tracking-panel');
    const reportingPanel = document.getElementById('reporting-panel');
    const recommendationsPanel = document.getElementById('recommendations-panel');
    const helpPanel = document.getElementById('help-panel');
    const helpContent = document.getElementById('help-content');

    /*** Helper Functions ***/

    // Hide all side panels
    function hideAllPanels() {
        const panels = document.querySelectorAll('.side-panel');
        panels.forEach(panel => {
            panel.style.transform = 'translateX(-100%)';
        });
        helpPanel.hidden = true;
    }

    // Toggle visibility of a specific panel
    function togglePanel(panel) {
        const isVisible = panel.style.transform === 'translateX(0px)';
        hideAllPanels();
        if (!isVisible) {
            panel.style.transform = 'translateX(0px)';
        }
    }

    // Render personalized recommendations
    function renderRecommendations(recommendations) {
        const recommendationsList = document.getElementById('recommendations-list');
        recommendationsList.innerHTML = ''; // Clear existing recommendations
        recommendations.forEach(([courseId, probability]) => {
            const listItem = document.createElement('li');
            listItem.textContent = `Course ID: ${courseId} - Best Match: ${(probability * 100).toFixed(2)}%  This course is recommended based on your preferences.`;
            recommendationsList.appendChild(listItem);
        });
    }

    // Update help panel content dynamically
    function updateHelpContent(content) {
        helpContent.textContent = content;
    }

    /*** Event Listeners ***/
    userManagementButton.addEventListener('click', () => {
        togglePanel(userManagementPanel);
        updateHelpContent('User Management: Here you can manage users, assign roles, and monitor user activity.');
    });

    progressTrackingButton.addEventListener('click', () => {
        togglePanel(progressTrackingPanel);
        updateHelpContent('Progress Tracking: Track individual and team progress through training modules.');
    });

    reportingButton.addEventListener('click', () => {
        const content = document.getElementById('report-content');
        content.textContent = 'Generating detailed reports...';
        setTimeout(() => {
            content.textContent = 'Training Completion Rates: \n Course A: 90% \n Course B: 75% \n Course C: 60% \nUser Activity: \n Active Users: 120 \n Inactive Users: 30';
        }, 1000); // Simulate delay for generating the report
        togglePanel(reportingPanel);
        updateHelpContent('Reporting: Detailed training completion rates, user activity reports, and key insights will be displayed here.');
    });

    recommendationsButton.addEventListener('click', () => {
        const userPreferences = { easy: 0.7, medium: 0.2, hard: 0.1 };
        const courseCatalog = [
            { id: 'easy', relevance: 0.9 },
            { id: 'medium', relevance: 0.5 },
            { id: 'hard', relevance: 0.2 }
        ];
        const recommendations = generatePersonalizedRecommendations(userPreferences, courseCatalog);
        renderRecommendations(recommendations);
        togglePanel(recommendationsPanel);
        updateHelpContent('Learning Recommendations: View personalized course suggestions based on your preferences.');
    });

    instructionsButton.addEventListener('click', () => {
        helpPanel.hidden = !helpPanel.hidden;
    });

    /*** Constraint Solver Logic ***/
    function constraintSolver(variables, constraints) {
        return variables.map(variable => {
            return {
                ...variable,
                satisfied: constraints.every(constraint => constraint(variable))
            };
        });
    }

    /*** Bayesian Inference Logic ***/
    function bayesianInference(prior, likelihoods) {
        const posterior = {};
        let normalizationConstant = 0;

        for (const outcome in likelihoods) {
            posterior[outcome] = prior[outcome] * likelihoods[outcome];
            normalizationConstant += posterior[outcome];
        }

        // Normalize posterior probabilities
        for (const outcome in posterior) {
            posterior[outcome] /= normalizationConstant;
        }

        return posterior;
    }

    /*** Personalized Learning Recommendations ***/
    function generatePersonalizedRecommendations(userPreferences, courseCatalog) {
        const prior = userPreferences; // User preference probabilities
        const likelihoods = courseCatalog.reduce((acc, course) => {
            acc[course.id] = course.relevance;
            return acc;
        }, {});

        const recommendations = bayesianInference(prior, likelihoods);
        return Object.entries(recommendations).sort((a, b) => b[1] - a[1]); // Sort by highest probability
    }

    /*** Debugging and Example Usage ***/
    console.log('--- Constraint Solver Example ---');
    const variables = [
        { name: 'Node A', value: 10 },
        { name: 'Node B', value: 15 }
    ];
    const constraints = [
        variable => variable.value > 5,
        variable => variable.value < 20
    ];
    console.log(constraintSolver(variables, constraints));

    console.log('--- Bayesian Inference Example ---');
    const prior = { easy: 0.6, medium: 0.3, hard: 0.1 };
    const likelihoods = { easy: 0.8, medium: 0.2, hard: 0.05 };
    console.log(bayesianInference(prior, likelihoods));

    console.log('--- Personalized Recommendations Example ---');
    const userPreferences = { easy: 0.7, medium: 0.2, hard: 0.1 };
    const courseCatalog = [
        { id: 'easy', relevance: 0.9 },
        { id: 'medium', relevance: 0.5 },
        { id: 'hard', relevance: 0.1 }
    ];
    console.log(generatePersonalizedRecommendations(userPreferences, courseCatalog));
});