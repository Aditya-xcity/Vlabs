# Description:
# This script works as a backend reaction resolver using file-based IPC.
#
# 1. It reads reaction data from a CSV file stored in the database folder.
# 2. It reads user input (two elements and their quantities) from an input text file.
# 3. It checks the reaction database to find a matching reaction.
#    - Matching is bidirectional (A + B or B + A both work).
# 4. If a valid reaction is found, the resulting compound formula and name
#    are written to an output text file.
# 5. If no reaction is found or an error occurs, an appropriate message is written instead.
#
# The program is designed to be executed as a standalone script and
# returns proper exit codes for success or failure.


import csv
import os
import sys

def read_reactions(csv_path):
    """Read reactions from CSV file."""
    reactions = []
    try:
        with open(csv_path, 'r', encoding='utf-8') as f:
            reader = csv.reader(f)
            for line in reader:
                
                if not line or line[0].strip().startswith('#'):
                    continue
                
                if len(line) >= 6:
                    el1 = line[0].strip()
                    qty1 = int(line[1].strip())
                    el2 = line[2].strip()
                    qty2 = int(line[3].strip())
                    product_formula = line[4].strip()
                    product_name = line[5].strip()
                    
                    reactions.append({
                        'el1': el1,
                        'qty1': qty1,
                        'el2': el2,
                        'qty2': qty2,
                        'product_formula': product_formula,
                        'product_name': product_name
                    })
    except Exception as e:
        return None, f"Error reading database: {str(e)}"
    
    return reactions, None

def find_reaction(reactions, input_el1, input_qty1, input_el2, input_qty2):
    """Find matching reaction (supports bidirectional matching)."""
    for r in reactions:
        # Direct match
        match1 = (r['el1'] == input_el1 and r['qty1'] == input_qty1 and 
                  r['el2'] == input_el2 and r['qty2'] == input_qty2)
        # Reverse match
        match2 = (r['el1'] == input_el2 and r['qty1'] == input_qty2 and 
                  r['el2'] == input_el1 and r['qty2'] == input_qty1)
        
        if match1 or match2:
            return f"Product: {r['product_formula']} ({r['product_name']})"
    
    return "No reaction found for this combination."

def main():
    # Determine project root
    script_dir = os.path.dirname(os.path.abspath(__file__))
    project_root = os.path.abspath(os.path.join(script_dir, '..'))
    
    # File paths
    db_path = os.path.join(project_root, 'database', 'reactions.csv')
    input_path = os.path.join(project_root, 'ipc', 'input.txt')
    output_path = os.path.join(project_root, 'ipc', 'output.txt')
    
    # Read input
    try:
        with open(input_path, 'r', encoding='utf-8') as f:
            parts = f.read().strip().split()
            if len(parts) != 4:
                raise ValueError("Invalid input format")
            
            input_el1 = parts[0]
            input_qty1 = int(parts[1])
            input_el2 = parts[2]
            input_qty2 = int(parts[3])
    except Exception as e:
        with open(output_path, 'w', encoding='utf-8') as f:
            f.write(f"Error reading input: {str(e)}")
        return 1
    
    # Read reactions database
    reactions, error = read_reactions(db_path)
    if error:
        with open(output_path, 'w', encoding='utf-8') as f:
            f.write(error)
        return 1
    
    # Find reaction
    result = find_reaction(reactions, input_el1, input_qty1, input_el2, input_qty2)
    
    # Write output
    with open(output_path, 'w', encoding='utf-8') as f:
        f.write(result)
    
    return 0

if __name__ == "__main__":
    sys.exit(main())
