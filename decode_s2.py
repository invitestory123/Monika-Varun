val = 0x390d032ab66acb0f
print("Hex:", hex(val))

# In S2 Geometry, 0x390d... 
# Let's see if s2sphere or similar is installed, or decode face
# First 3 bits are face (0 to 5)
face = val >> 61
print("S2 Face:", face)
