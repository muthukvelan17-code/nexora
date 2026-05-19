import json
import matplotlib.pyplot as plt
import os

# Load data
try:
    with open('performance_data.json', 'r') as f:
        data = json.load(f)
except FileNotFoundError:
    print("Error: performance_data.json not found. Run measure_performance.js first.")
    exit(1)

create_products = data['createProduct']
purchase_products = data['purchaseProduct']

# Create Product Metrics
cp_indices = [x['index'] for x in create_products]
cp_gas = [int(x['gasUsed']) for x in create_products]
cp_time = [x['executionTimeMs'] for x in create_products]

# Purchase Product Metrics
pp_indices = [x['index'] for x in purchase_products]
pp_gas = [int(x['gasUsed']) for x in purchase_products]
pp_time = [x['executionTimeMs'] for x in purchase_products]

# Setup plots
fig, axs = plt.subplots(2, 2, figsize=(14, 10))
fig.suptitle('Marketplace Contract Performance Analysis', fontsize=16)

# Plot 1: Create Product Gas
axs[0, 0].plot(cp_indices, cp_gas, marker='o', color='b', linestyle='-')
axs[0, 0].set_title('Create Product: Gas Used')
axs[0, 0].set_xlabel('Transaction Index')
axs[0, 0].set_ylabel('Gas Units')
axs[0, 0].grid(True, linestyle='--', alpha=0.7)

# Plot 2: Purchase Product Gas
axs[0, 1].plot(pp_indices, pp_gas, marker='o', color='g', linestyle='-')
axs[0, 1].set_title('Purchase Product: Gas Used')
axs[0, 1].set_xlabel('Transaction Index')
axs[0, 1].set_ylabel('Gas Units')
axs[0, 1].grid(True, linestyle='--', alpha=0.7)

# Plot 3: Create Product Time
axs[1, 0].plot(cp_indices, cp_time, marker='x', color='r', linestyle='-')
axs[1, 0].set_title('Create Product: Execution Time (ms)')
axs[1, 0].set_xlabel('Transaction Index')
axs[1, 0].set_ylabel('Time (ms)')
axs[1, 0].grid(True, linestyle='--', alpha=0.7)

# Plot 4: Purchase Product Time
axs[1, 1].plot(pp_indices, pp_time, marker='x', color='purple', linestyle='-')
axs[1, 1].set_title('Purchase Product: Execution Time (ms)')
axs[1, 1].set_xlabel('Transaction Index')
axs[1, 1].set_ylabel('Time (ms)')
axs[1, 1].grid(True, linestyle='--', alpha=0.7)

plt.tight_layout(rect=[0, 0.03, 1, 0.95])
output_file = 'performance_analysis.png'
plt.savefig(output_file)
print(f"Graph saved to {output_file}")
